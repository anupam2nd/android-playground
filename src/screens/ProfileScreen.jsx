import React, { useState } from 'react';
import { Text, View, Button, ScrollView, StyleSheet } from 'react-native';
import DeviceInfo from 'react-native-device-info';
import NetInfo from '@react-native-community/netinfo';

function ProfileScreen() {
  const [deviceInfo, setDeviceInfo] = useState([]);
  const [loading, setLoading] = useState(false);

  const getSystemInfo = async () => {
    setLoading(true);
    const info = [];

    try {
      // Synchronous calls
      info.push({ label: 'Device ID', value: DeviceInfo.getDeviceId() });
      info.push({ label: 'Bundle ID', value: DeviceInfo.getBundleId() });
      info.push({ label: 'System Name', value: DeviceInfo.getSystemName() });
      info.push({
        label: 'System Version',
        value: DeviceInfo.getSystemVersion(),
      });
      info.push({ label: 'App Version', value: DeviceInfo.getVersion() });
      info.push({ label: 'Build Number', value: DeviceInfo.getBuildNumber() });
      info.push({
        label: 'Application Name',
        value: DeviceInfo.getApplicationName(),
      });
      info.push({ label: 'Model', value: DeviceInfo.getModel() });
      info.push({ label: 'Brand', value: DeviceInfo.getBrand() });
      info.push({ label: 'Device Type', value: DeviceInfo.getDeviceType() });
      info.push({
        label: 'Is Tablet',
        value: DeviceInfo.isTablet().toString(),
      });
      info.push({
        label: 'Readable Version',
        value: DeviceInfo.getReadableVersion(),
      });
      // info.push({label: 'Timezone', value: DeviceInfo.getTimezone()});
      info.push({
        label: 'Has Notch',
        value: DeviceInfo.hasNotch().toString(),
      });
      info.push({
        label: 'Has Dynamic Island',
        value: DeviceInfo.hasDynamicIsland().toString(),
      });

      // Asynchronous calls
      const asyncInfo = await Promise.allSettled([
        DeviceInfo.getUniqueId().then(value => ({ label: 'Unique ID', value })),
        DeviceInfo.getManufacturer().then(value => ({
          label: 'Manufacturer',
          value,
        })),
        DeviceInfo.getDevice().then(value => ({ label: 'Device', value })),
        DeviceInfo.getDisplay().then(value => ({ label: 'Display', value })),
        DeviceInfo.getHardware().then(value => ({ label: 'Hardware', value })),
        DeviceInfo.getProduct().then(value => ({ label: 'Product', value })),
        DeviceInfo.getTotalMemory().then(value => ({
          label: 'Total Memory',
          value: `${(value / 1024 / 1024 / 1024).toFixed(2)} GB`,
        })),
        DeviceInfo.getUsedMemory().then(value => ({
          label: 'Used Memory',
          value: `${(value / 1024 / 1024).toFixed(2)} MB`,
        })),
        DeviceInfo.getTotalDiskCapacity().then(value => ({
          label: 'Total Disk Capacity',
          value: `${(value / 1024 / 1024 / 1024).toFixed(2)} GB`,
        })),
        DeviceInfo.getFreeDiskStorage().then(value => ({
          label: 'Free Disk Storage',
          value: `${(value / 1024 / 1024 / 1024).toFixed(2)} GB`,
        })),
        DeviceInfo.getIpAddress().then(value => ({
          label: 'IP Address',
          value,
        })),
        DeviceInfo.getMacAddress().then(value => ({
          label: 'MAC Address',
          value,
        })),
        DeviceInfo.getCarrier().then(value => ({ label: 'Carrier', value })),
        DeviceInfo.isEmulator().then(value => ({
          label: 'Is Emulator',
          value: value.toString(),
        })),
        DeviceInfo.isPinOrFingerprintSet().then(value => ({
          label: 'Pin/Fingerprint Set',
          value: value.toString(),
        })),
        DeviceInfo.isBatteryCharging().then(value => ({
          label: 'Battery Charging',
          value: value.toString(),
        })),
        DeviceInfo.getBatteryLevel().then(value => ({
          label: 'Battery Level',
          value: `${(value * 100).toFixed(1)}%`,
        })),
        DeviceInfo.getPowerState().then(value => ({
          label: 'Power State',
          value: JSON.stringify(value),
        })),
        DeviceInfo.isLocationEnabled().then(value => ({
          label: 'Location Enabled',
          value: value.toString(),
        })),
        DeviceInfo.getFirstInstallTime().then(value => ({
          label: 'First Install Time',
          value: new Date(value).toLocaleDateString(),
        })),
        DeviceInfo.getLastUpdateTime().then(value => ({
          label: 'Last Update Time',
          value: new Date(value).toLocaleDateString(),
        })),
        DeviceInfo.getInstanceId().then(value => ({
          label: 'Instance ID',
          value,
        })),
        DeviceInfo.getSerialNumber().then(value => ({
          label: 'Serial Number',
          value,
        })),
        DeviceInfo.getFontScale().then(value => ({
          label: 'Font Scale',
          value: value.toString(),
        })),
        DeviceInfo.getApiLevel().then(value => ({
          label: 'API Level',
          value: value.toString(),
        })),
        DeviceInfo.getBootloader().then(value => ({
          label: 'Bootloader',
          value,
        })),
        DeviceInfo.getCodename().then(value => ({ label: 'Codename', value })),
        DeviceInfo.getIncremental().then(value => ({
          label: 'Incremental',
          value,
        })),
        DeviceInfo.getSecurityPatch().then(value => ({
          label: 'Security Patch',
          value,
        })),
        DeviceInfo.getAndroidId().then(value => ({
          label: 'Android ID',
          value,
        })),
        DeviceInfo.getInstallReferrer().then(value => ({
          label: 'Install Referrer',
          value,
        })),
        DeviceInfo.supportedAbis().then(value => ({
          label: 'Supported ABIs',
          value: value.join(', '),
        })),
        DeviceInfo.supported32BitAbis().then(value => ({
          label: 'Supported 32-bit ABIs',
          value: value.join(', '),
        })),
        DeviceInfo.supported64BitAbis().then(value => ({
          label: 'Supported 64-bit ABIs',
          value: value.join(', '),
        })),
      ]);

      // Add successful async results
      asyncInfo.forEach(result => {
        if (result.status === 'fulfilled') {
          info.push(result.value);
        } else {
          // Handle rejected promises by showing error
          console.log('Failed to get info:', result.reason);
        }
      });

      setDeviceInfo(info);
    } catch (error) {
      console.error('Error getting device info:', error);
    } finally {
      setLoading(false);
    }
  };

  const getMinimalSystemInfo = async () => {
    try {
      // Get network info
      const netState = await NetInfo.fetch();

      // Map connection info
      const is_wifi = netState.type === 'wifi';
      const is_mobile_data = netState.type === 'cellular';
      const connection_type = netState.type; // "wifi" | "cellular" | "none" | "unknown"

      // GPS (location enabled or not)
      const is_gps = await DeviceInfo.isLocationEnabled();

      // Device info
      const device_type = DeviceInfo.getDeviceType(); // "handset" | "tablet" | etc.
      const device_manufacturer = await DeviceInfo.getManufacturer();
      const device_brand = DeviceInfo.getBrand();
      const device_model = DeviceInfo.getModel();
      const device_unique_id = await DeviceInfo.getUniqueId();

      // OS info
      const os_name = DeviceInfo.getSystemName(); // "Android" / "iOS"
      const os_version = DeviceInfo.getSystemVersion();

      // Carrier (network provider)
      const carrier = await DeviceInfo.getCarrier();

      // Final object
      return {
        is_gps,
        is_mobile_data,
        is_wifi,
        connection_type,
        carrier,
        device_type,
        device_manufacturer,
        device_brand,
        device_model,
        device_unique_id,
        os_name: os_name.toLowerCase(),
        os_version,
      };
    } catch (error) {
      console.error('Error fetching minimal system info:', error);
      return null;
    }
  };

  return (
    <View style={styles.container}>
      <Button
        title={loading ? 'Loading...' : 'Get System Info'}
        onPress={() => console.log(getMinimalSystemInfo())}
        disabled={loading}
      />

      <ScrollView style={styles.scrollView}>
        {/* {deviceInfo.map((item, index) => (
          <View key={index} style={styles.infoItem}>
            <Text style={styles.label}>{item.label}:</Text>
            <Text style={styles.value}>{item.value || 'N/A'}</Text>
          </View>
        ))} */}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  scrollView: {
    flex: 1,
    marginTop: 20,
  },
  infoItem: {
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
  value: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
});

export default ProfileScreen;
