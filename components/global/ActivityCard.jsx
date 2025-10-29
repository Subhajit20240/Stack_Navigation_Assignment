import React from "react";
import { View, Image, StyleSheet, ScrollView, Dimensions } from "react-native";

const { width } = Dimensions.get("window");

const CardGridView = () => {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.gridRow}>
        {/* 🟠 Left Large Image */}
        <Image
          source={{
            uri: "https://media.istockphoto.com/id/517188688/photo/mountain-landscape.jpg?s=612x612&w=0&k=20&c=A63koPKaCyIwQWOTFBRWXj_PwCrR4cEoOw2S9Q7yVl8=",
          }}
          style={styles.largeImage}
        />

        {/* 🔵 Right Column (Two Smaller Images) */}
        <View style={styles.rightColumn}>
          <Image
            source={{
              uri: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=60",
            }}
            style={styles.smallImage}
          />
          <Image
            source={{
              uri: "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=800&q=60",
            }}
            style={styles.smallImage}
          />
        </View>
      </View>
    </ScrollView>
  );
};

export default CardGridView;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f9f9fb",
    paddingVertical: 30,
  },

  gridRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: width * 0.9,
    marginBottom: 20,
    gap: 10,
  },

  largeImage: {
    width: "60%",
    height: 230,
    borderRadius: 20,
    resizeMode: "cover",
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },

  rightColumn: {
    width: "37%",
    justifyContent: "space-between",
  },

  smallImage: {
    width: "100%",
    height: 108,
    borderRadius: 20,
    resizeMode: "cover",
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 5,
    elevation: 4,
  },
});
