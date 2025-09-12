package com.androidplayground

import android.content.Context
import android.telephony.SubscriptionManager
import android.telephony.TelephonyManager
import com.facebook.react.bridge.*

class DualSimModule(reactContext: ReactApplicationContext) :
        ReactContextBaseJavaModule(reactContext) {
    override fun getName() = "DualSimModule"

    @ReactMethod
    fun getSimInfo(promise: Promise) {
        try {
            val subscriptionManager =
                    reactApplicationContext.getSystemService(
                            Context.TELEPHONY_SUBSCRIPTION_SERVICE
                    ) as
                            SubscriptionManager
            val activeSubscriptionInfoList = subscriptionManager.activeSubscriptionInfoList
            val simInfoList = WritableNativeArray()

            activeSubscriptionInfoList?.forEach { info ->
                val simInfo = WritableNativeMap()
                simInfo.putString("carrierName", info.carrierName.toString())
                simInfo.putString("displayName", info.displayName.toString())
                simInfo.putString("number", info.number)
                simInfo.putInt("simSlotIndex", info.simSlotIndex)
                simInfoList.pushMap(simInfo)
            }
            promise.resolve(simInfoList)
        } catch (e: Exception) {
            promise.reject("SIM_ERROR", e.message)
        }
    }

    @ReactMethod
    fun getSlotCount(promise: Promise) {
        try {
            val telephonyManager =
                    reactApplicationContext.getSystemService(Context.TELEPHONY_SERVICE) as
                            android.telephony.TelephonyManager
            val slotCount =
                    if (android.os.Build.VERSION.SDK_INT >= android.os.Build.VERSION_CODES.R) {
                        telephonyManager.activeModemCount
                    } else {
                        @Suppress("DEPRECATION") telephonyManager.phoneCount
                    }

            val subscriptionManager =
                    reactApplicationContext.getSystemService(
                            Context.TELEPHONY_SUBSCRIPTION_SERVICE
                    ) as
                            SubscriptionManager
            val activeSubscriptionInfoList = subscriptionManager.activeSubscriptionInfoList
            val insertedSimCount = activeSubscriptionInfoList?.size ?: 0

            val result = WritableNativeMap()
            result.putInt("slotCount", slotCount)
            result.putInt("insertedSimCount", insertedSimCount)
            promise.resolve(result)
        } catch (e: Exception) {
            promise.reject("SIM_ERROR", e.message)
        }
    }
}
