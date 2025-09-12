import { Text, Button, StyleSheet, View, Alert, Platform, PermissionsAndroid } from 'react-native';
import NetInfo from '@react-native-community/netinfo';
import DeviceInfo from 'react-native-device-info';
import Geolocation from '@react-native-community/geolocation';
import { NativeModules } from 'react-native';

function HomeScreen() {
  const { DualSimModule } = NativeModules;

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

  async function requestSimPermission() {
    if (Platform.OS === 'android') {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.READ_PHONE_STATE,
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    }
    return false;
  }

  const getSimDetails = async () => {
    const hasPermission = await requestSimPermission();
    if (!hasPermission) {
      Alert.alert('Permission denied', 'Cannot access SIM info');
      return;
    }
    try {
      const simInfo = await DualSimModule.getSimInfo();
      const slotCount = await DualSimModule.getSlotCount();
      Alert.alert('SIM Info', JSON.stringify(simInfo));
      console.log('SIM Info:', simInfo);
      console.log('Slot Count:', slotCount);
    } catch (error) {
      Alert.alert('Error', error.message);
    }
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

  return (
    <View style={styles.container}>
      <Button title="Career" color="#831594ff" onPress={getInfo} />
      <Button title="Sim Details" color="#f194ff" onPress={getSimDetails} />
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
