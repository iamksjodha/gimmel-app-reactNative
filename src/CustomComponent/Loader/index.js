import React, {
  useState,
  forwardRef,
  useEffect,
  useImperativeHandle,
} from 'react';
import { ActivityIndicator, Modal, Platform, View } from 'react-native';

import styles from './styles';
import colors from '../../CommonStyleSheet/Color';
import { Text } from 'native-base';

const Loader = forwardRef((props, ref) => {
  const [loaderState, setLoaderState] = useState(false);
  let animator = null;
  let timeout = null;

  useImperativeHandle(ref, () => ({
    updateStatus(status) {
      setLoaderState(status);
    },
  }));

  useEffect(() => {
    if (loaderState && animator) {
      animator.play(0, 120);
    }
  }, [loaderState]);

  return loaderState ? (
    Platform.OS === 'android' ? (
      <Modal visible={loaderState} transparent>
        <View
          style={{
            flex: 1,
            backgroundColor: 'rgba(255,255,255, 0.5)',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <ActivityIndicator size="large" color={colors.Primary} />
        </View>
      </Modal>
    ) : (
      <Modal visible={loaderState} transparent>
        <View style={styles.ModalView}>
          <ActivityIndicator size="large" color={colors.Primary} />
        </View>
      </Modal>
    )
  ) : null;
});

export default Loader;
