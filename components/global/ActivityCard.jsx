import React from "react";
import { View, Image, StyleSheet, ScrollView } from "react-native";

const CardGridView = () => {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.gridRow}>
        <Image
          source={{
            uri: "https://media.istockphoto.com/id/517188688/photo/mountain-landscape.jpg?s=612x612&w=0&k=20&c=A63koPKaCyIwQWOTFBRWXj_PwCrR4cEoOw2S9Q7yVl8=", // Yoga card
          }}
          style={styles.image}
        />
        <Image
          source={{
            uri: "https://i.ibb.co/b2933f28-b8fe-452a-ba79-f5bbf2076390.png", // Balance card
          }}
          style={styles.image}
        />
      </View>

      <View style={styles.gridRow}>
        <Image
          source={{
            uri: "https://i.ibb.co/b2933f28-b8fe-452a-ba79-f5bbf2076390.png",
          }}
          style={styles.image}
        />
        <Image
          source={{
            uri: "https://i.ibb.co/b2933f28-b8fe-452a-ba79-f5bbf2076390.png",
          }}
          style={styles.image}
        />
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
    backgroundColor: "#fff",
    paddingVertical: 20,
  },
  gridRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "90%",
    marginBottom: 20,
  },
  image: {
    width: "48%",
    height: 230,
    borderRadius: 20,
    resizeMode: "cover",
  },
});
