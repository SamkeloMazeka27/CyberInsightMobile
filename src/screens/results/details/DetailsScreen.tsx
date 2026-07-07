import React from 'react';
import {
  ScrollView,
  View,
  Text,
  TouchableOpacity,
} from 'react-native';
import { securityModules } from "../../../data/securityModules";
import styles from "./DetailsScreen.styles";

import { useNavigation, useRoute } from '@react-navigation/native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const renderValue = (value: any) => {

  if (value === null || value === undefined) {
    return 'N/A';
  }

  if (typeof value === 'boolean') {
    return value ? 'Yes' : 'No';
  }

  if (Array.isArray(value)) {
    return value.length === 0
      ? 'None'
      : value.join(', ');
  }

  return String(value);
};

const DetailsScreen = () => {

  const navigation = useNavigation<any>();

  const route = useRoute<any>();

  const { title, data } = route.params;


  const moduleInfo =
    securityModules[title as keyof typeof securityModules];


  return (

    <ScrollView style={styles.container}>

      <View style={styles.header}>

        <TouchableOpacity
          onPress={() => navigation.goBack()}>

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

     
     

      {Object.entries(data).map(
        ([key, value]) => (

          <View
            key={key}
            style={styles.card}>

            <Text style={styles.key}>
              {key.replace(/_/g, ' ')}
            </Text>

            {typeof value === 'object' &&
              value !== null &&
              !Array.isArray(value) ? (

              Object.entries(value).map(
                ([k, v]) => (

                  <View
                    key={k}
                    style={styles.row}>

                    <Text style={styles.subKey}>
                      {k.replace(/_/g, ' ')}
                    </Text>

                    <Text style={styles.value}>
                      {renderValue(v)}
                    </Text>

                  </View>

                ),
              )

            ) : (

              <Text style={styles.value}>
                {renderValue(value)}
              </Text>

            )}

          </View>

        ),
      )}

    

      <View style={{ height: 40 }} />

    </ScrollView>

  );

};



export default DetailsScreen;