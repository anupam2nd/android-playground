import { Text, Button, StyleSheet, View, Alert } from 'react-native';
import NetInfo from '@react-native-community/netinfo';
import DeviceInfo from 'react-native-device-info';
import Geolocation from '@react-native-community/geolocation';
import SimCardsManagerModule from 'react-native-sim-cards-manager';
import { NativeModules } from 'react-native';

function HomeScreen() {
  const getInfo = async () => {
    const carrier = await DeviceInfo.getCarrier();
    console.log('Carrier:', carrier);

    NetInfo.fetch().then(state => {
      console.log(state);
      Alert.alert(`Is connected? ${state.isConnected}`);
      // Alert.alert(JSON.stringify(state));
      console.log(state);
    });
  };

  const getImei = async () => {
    // Alert.alert('IMEI: not possible');
    const [
      deviceId,
      model,
      osVersion,
      carrier,
      systemName,
      systemVersion,
      brand,
    ] = await Promise.all([
      DeviceInfo.getDeviceId(),
      DeviceInfo.getModel(),
      DeviceInfo.getSystemVersion(),
      DeviceInfo.getCarrier(),
      DeviceInfo.getSystemName(),
      DeviceInfo.getSystemVersion(),
      DeviceInfo.getBrand(),
    ]);

    console.log('deviceId:', deviceId);
    console.log('model:', model);
    console.log('osVersion:', osVersion);
    console.log('carrier:', carrier);
    console.log('systemName:', systemName);
    console.log('systemVersion:', systemVersion);
    console.log('brand:', brand);
  };

  const getBetteryPercentage = async () => {
    const batteryLevel = await DeviceInfo.getBatteryLevel();
    console.log('Battery Level:', (batteryLevel * 100).toFixed(0));
  };

  const checkGPSStatus = () => {
    Geolocation.getCurrentPosition(
      position => {
        console.log('Location:', position);
      },
      error => {
        console.log(error);
        // If error is related to disabled location, GPS is OFF
        if (error.code === 2) {
          // error code 2 = POSITION_UNAVAILABLE
          Alert.alert('GPS seems to be OFF', error.message);
        } else {
          console.log('Error:', error);
        }
      },
      { enableHighAccuracy: true, timeout: 5000, maximumAge: 0 },
    );
  };

  const fetchSimInfo = async () => {
    const { DualSimModule } = NativeModules;

    await DualSimModule.getSimCarriers()
      .then(carriers => {
        console.log('SIMs:', carriers);
      })
      .catch(error => {
        console.log('Error fetching SIMs:', error);
      });
  };

  return (
    <View style={styles.container}>
      <Button title="Career" color="#831594ff" onPress={getInfo} />
      <Button title="IMEI" color="#f194ff" onPress={getImei} />
      <Button
        title="BatteryInfo"
        color="#f194ff"
        onPress={getBetteryPercentage}
      />
      <Button
        title="Android ID"
        color="#f194ff"
        onPress={() => {
          // DeviceInfo.getAndroidId().then(androidId => {
          //   Alert.alert('Android ID:', androidId);
          // });
          console.log(DeviceInfo);
          DeviceInfo.getUniqueId().then(uniqueId => {
            Alert.alert('ios Unique ID:', uniqueId);
          });
        }}
      />

      <Button title="Check GPS" color="#f194ff" onPress={checkGPSStatus} />

      <Button title="Get Sim Info" color="#f194ff" onPress={fetchSimInfo} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    rowGap: 10,
  },
});

export default HomeScreen;
