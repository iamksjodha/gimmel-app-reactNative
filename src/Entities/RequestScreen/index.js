import { View, Text } from 'react-native';
import React from 'react';
import styles from './style';
import { TouchableOpacity } from 'react-native';
import AddIcon from '../../Assets/Images/AddIcon.svg';
import { FlatList } from 'native-base';
import colors from '../../CommonStyleSheet/Color';
import BailiconOrange from "../../Assets/Images/BailIconOrange.svg"
import BailIconPrimary from "../../Assets/Images/BailIconPrimary.svg"

const requirdData = [
  { id: 1, title: 'Understanding and Managing Anxiety in Teenagers', text: 'A 15-minute video explaining the causes of anxiety in teenagers, signs to watch for, and practical strategies for managing it. It should include interviews with mental health professionals and real-life testimonials.', avoidid: 'Avoid discussing severe psychological disorders, and do not use any technical mental health jargon that requires advanced knowledge.', details: 'The material should be friendly and accessible for both teens and parents, using simple language and clear examples. Provide resources for further help, like counseling services.' },
  { id: 2, title: 'The Science Behind Addiction: How Substance Use Impacts the Brain', text: 'A 15-minute video explaining the causes of anxiety in teenagers, signs to watch for, and practical strategies for managing it. It should include interviews with mental health professionals and real-life testimonials.', avoidid: 'Avoid discussing severe psychological disorders, and do not use any technical mental health jargon that requires advanced knowledge.', details: 'The material should be friendly and accessible for both teens and parents, using simple language and clear examples. Provide resources for further help, like counseling services.' },
  { id: 3, title: 'How Social Media Affects Mental Health and Emotional Well-being', text: 'A 15-minute video explaining the causes of anxiety in teenagers, signs to watch for, and practical strategies for managing it. It should include interviews with mental health professionals and real-life testimonials.', avoidid: 'Avoid discussing severe psychological disorders, and do not use any technical mental health jargon that requires advanced knowledge.', details: 'The material should be friendly and accessible for both teens and parents, using simple language and clear examples. Provide resources for further help, like counseling services.' },
  { id: 4, title: 'Preventing Cyberbullying: Safety Tips for Online Behavior', text: 'A 15-minute video explaining the causes of anxiety in teenagers, signs to watch for, and practical strategies for managing it. It should include interviews with mental health professionals and real-life testimonials.', avoidid: 'Avoid discussing severe psychological disorders, and do not use any technical mental health jargon that requires advanced knowledge.', details: 'The material should be friendly and accessible for both teens and parents, using simple language and clear examples. Provide resources for further help, like counseling services.' },
  { id: 5, title: 'The Role of Dopamine in Motivation and Decision-Making', text: 'A 15-minute video explaining the causes of anxiety in teenagers, signs to watch for, and practical strategies for managing it. It should include interviews with mental health professionals and real-life testimonials.', avoidid: 'Avoid discussing severe psychological disorders, and do not use any technical mental health jargon that requires advanced knowledge.', details: 'The material should be friendly and accessible for both teens and parents, using simple language and clear examples. Provide resources for further help, like counseling services.' },
];



const RequestScreen = ({ loading, handleNavigateCreateRequest, handleNavigateRequestOverView, requestList }) => {



  const renderItem = ({ item }) => (
    <TouchableOpacity style={[styles.requirdBox,
    {
      backgroundColor: item?.isNotified === true ? colors.LightOrange : colors.RequirdBg,
      borderColor: item?.isNotified === true ? colors.Orange : colors.Primary,
    }]} onPress={() => handleNavigateRequestOverView(item)}>
      <View style={styles.textMainCont}>

        <View style={styles.textContaner}>
          <Text
            style={[
              styles.requirdTitle,
              { color: item?.isNotified === true ? colors.Orange : colors.Primary }
            ]}
          >
            {item?.title}
          </Text>
          <Text
            style={[
              styles.requirdText,
              { color: item?.isNotified === true ? colors.Orange : colors.Primary },
            ]}
          >
            {item?.description}
          </Text>
        </View>
        <View>
          {item?.isNotified === true ? <BailiconOrange /> : <BailIconPrimary />}
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <View>
            <Text style={styles.headerText}>Request</Text>
          </View>
          <View style={styles.addIcon}>
            <TouchableOpacity onPress={handleNavigateCreateRequest}>
              <AddIcon />
            </TouchableOpacity>
          </View>
        </View>
        <View style={[styles.line, { zIndex: 7000 }]} />
        <View style={styles.requridList}>
          {!loading ? (
            requestList && requestList.length > 0 ? (
              <FlatList
                data={requestList}
                renderItem={renderItem}
                keyExtractor={(item) => item.id?.toString()}
                contentContainerStyle={styles.requirdCon}
              />
            ) : (
              <View style={{ justifyContent: 'center', alignItems: 'center', height: "100%", paddingHorizontal: 15 }}>
                <Text style={styles.nodata}>
                  {`Couldn't find the video you're looking for? Submit a request. We'll help find it for you!`}
                </Text>
                <TouchableOpacity style={styles.requestButton} onPress={handleNavigateCreateRequest}>
                  <Text style={[styles.headerText, { marginTop: 0 }]}>Request a Video</Text>
                </TouchableOpacity>
              </View>
            )
          ) : null}
        </View>


      </View>
    </View>
  )
}

export default RequestScreen