import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

const WeekDaySelector = () => {
  const [selectedDay, setSelectedDay] = useState("Wed");

  const weekDays = [
    { day: "Sun", date: 22 },
    { day: "Mo", date: 23 },
    { day: "Tue", date: 24 },
    { day: "We", date: 25 },
    { day: "Thu", date: 26 },
    { day: "Fri", date: 27 },
    { day: "Sat", date: 28 },
  ];

  return (
    <View style={styles.container}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {weekDays.map((item, index) => {
          const isSelected = item.day === selectedDay;
          return (
            <TouchableOpacity
              key={index}
              style={[styles.dayContainer, isSelected && styles.selectedDay]}
              onPress={() => setSelectedDay(item.day)}
            >
              {/* 🔵 Small top dot when selected */}
              {isSelected && <View style={styles.dot} />}

              <Text style={[styles.dayText, isSelected && styles.selectedText]}>
                {item.day}
              </Text>
              <Text style={[styles.dateText, isSelected && styles.selectedText]}>
                {item.date}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

export default WeekDaySelector;

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
  },
  dayContainer: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
    borderColor: "black",
    borderWidth: 1.2,
    borderRadius: 40, // 🔹 gives the oval shape
    marginHorizontal: 6,
    paddingVertical: 12,
    paddingHorizontal: 16,
    width: 60,
    height: 80,
    position: "relative",
  },
  selectedDay: {
    backgroundColor: "black",
    borderColor: "black",
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#fff",
    position: "absolute",
    top: 8,
  },
  dayText: {
    color: "#000",
    fontSize: 14,
    fontWeight: "600",
    marginTop: 10,
  },
  dateText: {
    color: "#000",
    fontSize: 13,
    marginTop: 2,
  },
  selectedText: {
    color: "#fff",
  },
});
