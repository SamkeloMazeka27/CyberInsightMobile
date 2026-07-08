import React from "react";
import {
  ScrollView,
  View,
  Text,
  TouchableOpacity,
} from "react-native";

import { useNavigation, useRoute } from "@react-navigation/native";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";

import styles from "./DetailsScreen.styles";

const DetailsScreen = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();

  const { title, data } = route.params;

  const renderItem = (label: string, value: any, level = 0): React.ReactNode => {
    // null / undefined
    if (value === null || value === undefined) {
      return (
        <View
          key={label}
          style={[styles.row, { marginLeft: level * 15 }]}
        >
          <Text style={styles.subKey}>{label}</Text>
          <Text style={styles.value}>N/A</Text>
        </View>
      );
    }

    // boolean
    if (typeof value === "boolean") {
      return (
        <View
          key={label}
          style={[styles.row, { marginLeft: level * 15 }]}
        >
          <Text style={styles.subKey}>{label}</Text>
          <Text style={styles.value}>{value ? "Yes" : "No"}</Text>
        </View>
      );
    }

    // primitive
    if (
      typeof value === "string" ||
      typeof value === "number"
    ) {
      return (
        <View
          key={label}
          style={[styles.row, { marginLeft: level * 15 }]}
        >
          <Text style={styles.subKey}>
            {label.replace(/_/g, " ")}
          </Text>

          <Text style={styles.value}>
            {String(value)}
          </Text>
        </View>
      );
    }

    // array
    if (Array.isArray(value)) {
      return (
        <View key={label}>
          <Text
            style={[
              styles.subKey,
              {
                marginTop: 10,
                marginBottom: 10,
                marginLeft: level * 15,
              },
            ]}
          >
            {label.replace(/_/g, " ")}
          </Text>

          {value.length === 0 ? (
            <Text
              style={[
                styles.value,
                { marginLeft: level * 15 },
              ]}
            >
              None
            </Text>
          ) : (
            value.map((item, index) => (
              <View
                key={index}
                style={{
                  borderWidth: 1,
                  borderColor: "#E5E7EB",
                  borderRadius: 10,
                  padding: 10,
                  marginBottom: 10,
                  marginLeft: level * 15,
                }}
              >
                {typeof item === "object"
                  ? Object.entries(item).map(([k, v]) =>
                      renderItem(k, v, level + 1)
                    )
                  : (
                    <Text style={styles.value}>
                      {String(item)}
                    </Text>
                  )}
              </View>
            ))
          )}
        </View>
      );
    }

    // object
    if (typeof value === "object") {
      return (
        <View key={label}>
          <Text
            style={[
              styles.subKey,
              {
                marginTop: 10,
                marginBottom: 10,
                marginLeft: level * 15,
              },
            ]}
          >
            {label.replace(/_/g, " ")}
          </Text>

          {Object.entries(value).map(([k, v]) =>
            renderItem(k, v, level + 1)
          )}
        </View>
      );
    }

    return null;
  };

  return (
    <ScrollView style={styles.container}>

      <View style={styles.header}>

        <TouchableOpacity
          onPress={() => navigation.goBack()}
        >
          <MaterialIcons
            name="arrow-back"
            size={28}
            color="#111827"
          />
        </TouchableOpacity>

        <Text style={styles.title}>
          {title}
        </Text>

      </View>

      {Object.entries(data).map(([key, value]) => (

        <View
          key={key}
          style={styles.card}
        >

          <Text style={styles.key}>
            {key.replace(/_/g, " ")}
          </Text>

          {renderItem(key, value)}

        </View>

      ))}

      <View style={{ height: 40 }} />

    </ScrollView>
  );
};

export default DetailsScreen;