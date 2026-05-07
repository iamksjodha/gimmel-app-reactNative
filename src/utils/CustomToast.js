import { Platform, ToastAndroid } from 'react-native';
import Toast from 'react-native-simple-toast';

class CustomToast {
    static show(message, duration = 'SHORT') {
        if (Platform.OS === 'android') {
            // Use native Android toast with TOP gravity to show at the top
            const androidDuration = duration === 'LONG' ? ToastAndroid.LONG : ToastAndroid.SHORT;
            ToastAndroid.showWithGravity(message, androidDuration, ToastAndroid.TOP);
        } else {
            // For iOS, use the original toast library
            const toastDuration = duration === 'LONG' ? Toast.LONG : Toast.SHORT;
            Toast.show(message, toastDuration);
        }
    }

    static showLong(message) {
        this.show(message, 'LONG');
    }

    static showShort(message) {
        this.show(message, 'SHORT');
    }
}

export default CustomToast; 