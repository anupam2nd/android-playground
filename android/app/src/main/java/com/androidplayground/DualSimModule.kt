package com.androidplayground

import android.content.Context
import android.os.Build
import android.telephony.SubscriptionInfo
import android.telephony.SubscriptionManager
import com.facebook.react.bridge.*

class DualSimModule(reactContext: ReactApplicationContext) : ReactContextBaseJavaModule(reactContext) {

    override fun getName(): String {
        return "DualSimModule"
    }

    @ReactMethod
    fun getSimCarriers(promise: Promise) {
        try {
            val context: Context = reactApplicationContext
            val subscriptionManager = context.getSystemService(Context.TELEPHONY_SUBSCRIPTION_SERVICE) as SubscriptionManager
            val carrierList = Arguments.createArray()

            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP_MR1) {
                val subscriptionInfos: List<SubscriptionInfo>? = subscriptionManager.activeSubscriptionInfoList
                subscriptionInfos?.forEach { info ->
                    val sim = Arguments.createMap()
                    sim.putInt("slotIndex", info.simSlotIndex)
                    sim.putString("carrierName", info.carrierName?.toString())
                    sim.putString("countryIso", info.countryIso)
                    sim.putString("number", info.number) // might be empty on many carriers
                    carrierList.pushMap(sim)
                }
            }
            promise.resolve(carrierList)
        } catch (e: Exception) {
            promise.reject("SIM_ERROR", e)
        }
    }
}
