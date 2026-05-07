import React from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import Modal from 'react-native-modal';

const SwipeDownModal = ({
  isVisible,
  onClose,
  children,
  modalHeight = '90%', // Customize height
  backdropOpacity = 0.5, // Customize overlay dim
}) => {
  return (
    <Modal
      isVisible={isVisible}
      onBackdropPress={onClose}
      onSwipeComplete={onClose}
      swipeDirection="down"
      backdropOpacity={backdropOpacity}
      style={styles.modal}
      propagateSwipe
      useNativeDriver
    >
      <View style={[styles.modalContent, { height: modalHeight }]}>
        <TouchableOpacity activeOpacity={1} style={styles.dragIndicatorWrapper}>
          <View style={styles.dragIndicator} />
        </TouchableOpacity>

        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
      </View>
    </Modal>
  );
};

export default SwipeDownModal;

const styles = StyleSheet.create({
  modal: {
    justifyContent: 'flex-end',
    margin: 0,
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    overflow: 'hidden',
  },
  dragIndicatorWrapper: {
    alignItems: 'center',
    paddingVertical: 10,
  },
  dragIndicator: {
    width: 60,
    height: 5,
    backgroundColor: '#ccc',
    borderRadius: 5,
  },
});
