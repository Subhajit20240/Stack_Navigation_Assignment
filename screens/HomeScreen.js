import { StyleSheet, Text, View, Image } from "react-native";
import React from "react";
import Feather from "@expo/vector-icons/Feather";
import WeekDaySelector from "../components/global/WeekDaySelector";
import ActivityCard from "../components/global/ActivityCard";
import AntDesign from '@expo/vector-icons/AntDesign';

import { MaterialIcons } from '@expo/vector-icons';
import { Ionicons } from '@expo/vector-icons';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { TouchableOpacity } from "react-native";
import { ScrollView } from "react-native";

const HomeScreen = ({navigation}) => {
  return (

  
    
    <View style={{ flex: 1, backgroundColor: "#fff" }}>

        
    <ScrollView>
      <View style={styles.container1}>
    

            <View style={styles.images}>
          <Image
            source={{
              uri: "https://images.pexels.com/photos/1704488/pexels-photo-1704488.jpeg",
            }}
            style={styles.profileImage}
          />
        </View>

        <View style={styles.content}>
          <Text style={styles.greeting}>Hello, Sandra </Text>
          <Text style={styles.date}>Today 25 Nov</Text>
        </View>

        <View style={styles.icon}>
          <Feather name="search" size={24} color="black" />
        </View>
      </View>

      <View style={styles.content1}>
        <Image
          source={{
            uri: "https://media.istockphoto.com/id/517188688/photo/mountain-landscape.jpg?s=612x612&w=0&k=20&c=A63koPKaCyIwQWOTFBRWXj_PwCrR4cEoOw2S9Q7yVl8=",
          }}
          style={styles.banner}
        />
      </View>
      <WeekDaySelector/>
      {/* heading- Your Plan */}
      <View style={{marginTop:20, marginHorizontal:20}}>
        <Text style={{fontSize:22, fontWeight:"bold", color:"black"}}>Your Plan</Text>
      </View>
      <ActivityCard/>


        </ScrollView>

        
      <View style={{flexDirection:"row", justifyContent:"space-around",marginBottom:30 }}>
        <View>
        <TouchableOpacity onPress={() => navigation.navigate("Dashboard")}>
            <AntDesign name="home" size={24} color="black" />
          </TouchableOpacity>
        </View>
        <View><MaterialIcons name="dashboard" size={24} color="black" /></View>
        <View> <Ionicons name="stats-chart-sharp" size={24} color="black" /></View>
        <View><MaterialCommunityIcons name="face-man-profile" size={24} color="black" /></View>
      </View>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container1: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    margin: 20,
  },
  images: {
    flex: 1,
  },
  profileImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  content: {
    flex: 4,
    alignItems: "center",
  },
  greeting: {
    fontSize: 17,
    fontWeight: "bold",
    color: "black",
  },
  date: {
    color: "#444",
  },
  icon: {
    flex: 1,
    alignItems: "flex-end",
  },
  content1: {
    alignItems: "center",
  },
  banner: {
    width: "90%",
    height: 200,
    borderRadius: 20,
    marginHorizontal: 20,
    marginTop: 20,
  },
});
