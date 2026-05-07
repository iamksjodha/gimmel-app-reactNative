import React from 'react'
import { Platform } from 'react-native';
import { Stack, Input, Box, TextArea } from 'native-base';
import { View, Text, TouchableOpacity } from 'react-native'
import { KeyboardAvoidingScrollView } from 'react-native-keyboard-avoiding-scroll-view';

import styles from './style';
import colors from '../../CommonStyleSheet/Color';
import BackIcon from '../../Assets/Images/Gimmel-Back.svg';
import LoadingImg from "../../Assets/Images/RequestLoadingImg.svg"
import CustomButton from '../../CustomComponent/CustomButton';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
const RequestMaterialScreen = ({ handleNavigateBack, handleNavigateRequestAnswer, data }) => {

  const insets = useSafeAreaInsets();

  const inputDate = data?.createdAt || "";

  const date = new Date(inputDate);

  const formattedDate = `${String(date.getMonth() + 1).padStart(2, '0')}. ${String(date.getDate()).padStart(2, '0')}. ${date.getFullYear()}`;

  return (
    <View style={[styles.safeArea, { paddingTop: insets.top }]}>
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={handleNavigateBack}>
            <BackIcon style={styles.arrowIcon} />
          </TouchableOpacity>
          <View>
            <Text style={styles.headerText}>{data?.title}</Text>
          </View>
        </View>
        <View style={styles.line} />

        <KeyboardAvoidingScrollView>
          <View style={styles.contantCon}>
            <View style={styles.loadingCon}>
              <View>
                <LoadingImg style={styles.loadingimg} />
                <Text style={styles.loadingText}>Stay tuned! We are working on finding you the best fitting materials.</Text>
              </View>
            </View>
            <View style={styles.requestCon}>
              <Stack w="100%" maxW="100%" mx="auto">
                <Text style={styles.lable}>Date posted</Text>
                <Input
                  borderRadius={8}
                  backgroundColor={colors.White}
                  borderColor={colors.DeepGary}
                  py={Platform.OS === "ios" ? 3.5 : 2}
                  focusOutlineColor={colors.Primary}
                  name="yourRequest"
                  value={formattedDate}
                  style={styles.inputText}
                  editable={false}
                />
              </Stack>
              <View style={styles.inputCon}>
                <View style={styles.modalFlex}>
                  <Text style={styles.lable}>Title of your request</Text>
                </View>
                <Box alignItems="center" w="100%">
                  <TextArea h={20} w="100%" maxW="400" borderRadius={10} borderColor={colors.DeepGary}
                    value={data?.title}
                    style={styles.inputText}
                    isReadOnly={true}
                  />
                </Box>
              </View>
              <View style={styles.inputCon}>
                <View style={styles.modalFlex}>
                  <Text style={styles.lable}>Material description</Text>
                </View>
                <Box alignItems="center" w="100%">
                  <TextArea h={40} w="100%" maxW="400" borderRadius={10} borderColor={colors.DeepGary}
                    value={data?.description}
                    style={styles.inputText}
                    isReadOnly={true}
                  />
                </Box>
              </View>
              <View style={styles.inputCon}>
                <View style={styles.modalFlex}>
                  <Text style={styles.lable}>What should be avoided?</Text>
                </View>
                <Box alignItems="center" w="100%">
                  <TextArea h={40} w="100%" maxW="400" borderRadius={10} borderColor={colors.DeepGary}
                    value={data?.avoidedDetails}
                    style={styles.inputText}
                    isReadOnly={true}
                  />
                </Box>
              </View>

              <View style={styles.inputCon}>
                <View style={styles.modalFlex}>
                  <Text style={styles.lable}>Additional details</Text>
                </View>
                <Box alignItems="center" w="100%">
                  <TextArea h={40} w="100%" maxW="400" borderRadius={10} borderColor={colors.DeepGary}
                    isReadOnly={true}
                    value={data?.addDetails}
                    style={styles.inputText} />
                </Box>
              </View>
            </View>
          </View>
        </KeyboardAvoidingScrollView>
      </View>
    </View>
  )
}

export default RequestMaterialScreen