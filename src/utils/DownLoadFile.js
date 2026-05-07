import React from 'react';
import { PermissionsAndroid, Platform, Share, Alert, Linking } from 'react-native';
import RNBlobUtil from 'react-native-blob-util';
import { AlertHelper } from './AlertHelper';
import CustomToast from "./CustomToast";

// ✅ Permission handling
const requestPermissions = async () => {
  try {
    if (Platform.OS !== 'android') return true;

    let permissionsToRequest = [];

    if (Platform.Version >= 34) {
      permissionsToRequest.push(PermissionsAndroid.PERMISSIONS.READ_MEDIA_VISUAL_USER_SELECTED);
    } else if (Platform.Version >= 33) {
      permissionsToRequest.push(
        PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES,
        PermissionsAndroid.PERMISSIONS.READ_MEDIA_VIDEO,
        PermissionsAndroid.PERMISSIONS.READ_MEDIA_AUDIO
      );
    } else if (Platform.Version >= 29) {
      return true;
    } else {
      permissionsToRequest.push(PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE);
    }

    const granted = await PermissionsAndroid.requestMultiple(permissionsToRequest);

    const deniedPermissions = permissionsToRequest.filter(
      (permission) => granted[permission] !== PermissionsAndroid.RESULTS.GRANTED
    );

    if (deniedPermissions.length > 0) {
      const neverAskAgain = permissionsToRequest.filter(
        (permission) => granted[permission] === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN
      );

      if (neverAskAgain.length > 0) {
        Alert.alert(
          "Permission Needed",
          "Storage access is required. Please enable it in settings.",
          [
            { text: "Cancel", style: "cancel" },
            { text: "Open Settings", onPress: () => Linking.openSettings() }
          ]
        );
      }

      return false;
    }

    return true;
  } catch (error) {
    console.error("Permission request error:", error);
    return false;
  }
};

const downloadPdf = async (url, type, token) => {
  const fileName = `${type}.pdf`;
  const downloadsDir = RNBlobUtil.fs.dirs.DownloadDir;
  const cacheDir = RNBlobUtil.fs.dirs.CacheDir;

  if (Platform.OS === 'android') {
    const granted = await requestPermissions();

    if (granted) {
      downloadPdfAndroid(url, downloadsDir, fileName, token);
      // AlertHelper.show('success', "Gimmel", 'File successfully downloaded');
    } else {
      AlertHelper.show('danger', "Gimmel", 'Permission Denied');
    }
  } else if (Platform.OS === 'ios') {
    downloadPdfIos(url, cacheDir, fileName, token);
  }
};

const downloadPdfAndroid = async (url, DownloadDir, fileName, token) => {
  CustomToast.showLong('Download started...');

  RNBlobUtil.config({
    fileCache: true,
    appendExt: 'pdf',
    addAndroidDownloads: {
      useDownloadManager: true,
      notification: true,
      title: fileName,
      mime: 'application/pdf',
      path: `${DownloadDir}/${fileName}`,
      description: 'Downloading file...',
    },
  })
    .fetch('GET', url, { Authorization: `Bearer ${token}` })
    .progress((received, total) => {
      let progress = Math.floor((received / total) * 100);
      if (progress % 10 === 0) {
        CustomToast.showShort(`Downloading... ${progress}%`);
      }
    })
    .then((res) => {
      CustomToast.showLong('Download complete!');
    })
    .catch((error) => {
      CustomToast.showLong('Download failed!');
      console.error('Download error:', error);
    });
};

const downloadPdfIos = async (url, CacheDir, fileName, token) => {
  CustomToast.showLong('Download started...');

  RNBlobUtil.config({
    fileCache: true,
    appendExt: 'pdf',
    path: `${CacheDir}/${fileName}`,
  })
    .fetch('GET', url, { Authorization: `Bearer ${token}` })
    .progress((received, total) => {
      let progress = Math.floor((received / total) * 100);
      if (progress % 10 === 0) {
        CustomToast.showShort(`Downloading... ${progress}%`);
      }
    })
    .then(async (res) => {
      CustomToast.showLong('Download complete!');

      try {
        const result = await Share.share({ url: res.path() });

        if (result.action === Share.sharedAction) {
          CustomToast.showLong('File successfully saved!');
        }
      } catch (error) {
        CustomToast.showLong('Sharing failed!');
      }

      res.flush(); // Optional: clear cache after sharing
    })
    .catch((error) => {
      CustomToast.showLong('Download failed!');
      console.error('Download error:', error);
    });
};

export default downloadPdf;
