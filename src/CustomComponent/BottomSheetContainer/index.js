import React, { useRef } from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  Text,
  TextInput,
  StyleSheet,
} from 'react-native';

import RBSheet from 'react-native-raw-bottom-sheet';
import data from './list.json';

const BottomSheetScreen = () => {
  const refStandard = useRef();
  const refScrollable = useRef();
  const refDatePicker = useRef();
  const refInput = useRef();
  const refMessage = useRef();

  return (
    <View style={styles.container}>
      <Text style={styles.textTitle}>REACT NATIVE RAW BOTTOM SHEET</Text>
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          onPress={() => refStandard.current.open()}
          style={styles.button}>
          <Text style={styles.buttonTitle}>STANDARD</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => refScrollable.current.open()}
          style={styles.button}>
          <Text style={styles.buttonTitle}>SCROLLABLE</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => refDatePicker.current.open()}
          style={styles.button}>
          <Text style={styles.buttonTitle}>DATE PICKER</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => refInput.current.open()}
          style={styles.button}>
          <Text style={styles.buttonTitle}>TEXT INPUT</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => refMessage.current.open()}
          style={styles.button}>
          <Text style={styles.buttonTitle}>MESSAGE</Text>
        </TouchableOpacity>
      </View>

      {/* List Menu */}
      <RBSheet ref={refStandard} draggable dragOnContent height={330}>
        <View style={styles.listContainer}>
          <Text style={styles.listTitle}>Create</Text>
          {data.lists.map(list => (
            <TouchableOpacity
              key={list.label}
              style={styles.listButton}
              onPress={() => refStandard.current.close()}>
              <Text style={styles.listLabel}>{list.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </RBSheet>

      {/* Grid Menu */}
      <RBSheet
        ref={refScrollable}
        draggable
        customModalProps={{
          animationType: 'slide',
          statusBarTranslucent: true,
        }}
        customStyles={{
          container: {
            borderTopLeftRadius: 10,
            borderTopRightRadius: 10,
          },
          draggableIcon: {
            width: 80,
          },
        }}>
        <ScrollView>
          <View style={styles.gridContainer}>
            {data.grids.map(grid => (
              <TouchableOpacity
                key={grid.label}
                onPress={() => refScrollable.current.close()}
                style={styles.gridButtonContainer}>
                <View
                  style={[styles.gridButton, { backgroundColor: grid.color }]}
                />
                <Text style={styles.gridLabel}>{grid.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </RBSheet>

      {/* Date Picker IOS */}
      <RBSheet
        ref={refDatePicker}
        onOpen={() => console.log('RBSheet is Opened')}
        onClose={() => console.log('RBSheet is Closed')}>
        <View style={styles.dateHeaderContainer}>
          <TouchableOpacity
            onPress={() => refDatePicker.current.close()}
            style={styles.dateHeaderButton}>
            <Text style={styles.dateHeaderButtonCancel}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => refDatePicker.current.close()}
            style={[styles.dateHeaderButton]}>
            <Text style={styles.dateHeaderButtonDone}>Done</Text>
          </TouchableOpacity>
        </View>
      </RBSheet>

      {/* TextInput */}
      <RBSheet
        ref={refInput}
        height={60}
        closeOnPressMask={true}
        closeOnPressBack={true}
        customStyles={{
          wrapper: { backgroundColor: '#fff' },
        }}>
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            autoFocus
            placeholder="Write a comment..."
          />
          <TouchableOpacity onPress={() => refInput.current.close()}>
            <Text style={styles.sendButton}>Send</Text>
          </TouchableOpacity>
        </View>
      </RBSheet>

      {/* Alert */}
      <RBSheet
        ref={refMessage}
        openDuration={150}
        closeDuration={100}
        customStyles={{
          wrapper: { backgroundColor: 'transparent' },
        }}>
        <View style={styles.messageContainer}>
          <Text style={styles.messageTitle}>Awesome!</Text>
          <Text style={styles.message}>
            You can add your own component whatever you want. If you don't like
            our default style you can customize whatever you like.
          </Text>
          <View style={styles.messageButtonContainer}>
            <TouchableOpacity
              style={styles.messageButton}
              onPress={() => refMessage.current.close()}>
              <Text style={styles.messageButtonText}>CLOSE</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.messageButton, styles.messageButtonRight]}
              onPress={() => refMessage.current.close()}>
              <Text
                style={[
                  styles.messageButtonText,
                  styles.messageButtonTextRight,
                ]}>
                GREAT
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </RBSheet>
    </View>
  );
};

const styles = StyleSheet.create({
  // ... same styles as before ...
  // only removed unused icon styles if needed

  inputContainer: {
    borderTopWidth: 1.5,
    borderTopColor: '#ccc',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
  },
  input: {
    flex: 1,
    height: 36,
    borderRadius: 36,
    paddingHorizontal: 10,
    backgroundColor: '#f1f1f1',
    marginHorizontal: 10,
  },
  sendButton: {
    color: '#006BFF',
    fontWeight: 'bold',
  },
});

export default BottomSheetScreen;
