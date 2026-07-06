import React from 'react';
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import {useNavigation, useRoute} from '@react-navigation/native';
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

  const {title, data} = route.params;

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

      <View style={{height:40}} />

    </ScrollView>

  );

};

const styles = StyleSheet.create({

  container:{
    flex:1,
    backgroundColor:'#F4F8FC',
    padding:20,
  },

  header:{
    flexDirection:'row',
    alignItems:'center',
    marginTop:10,
    marginBottom:20,
  },

  title:{
    fontSize:24,
    fontWeight:'700',
    marginLeft:15,
  },

  card:{
    backgroundColor:'#fff',
    borderRadius:18,
    padding:18,
    marginBottom:15,
    elevation:2,
  },

  key:{
    fontSize:18,
    fontWeight:'700',
    marginBottom:12,
    textTransform:'capitalize',
  },

  row:{
    flexDirection:'row',
    justifyContent:'space-between',
    marginBottom:10,
  },

  subKey:{
    color:'#6B7280',
    flex:1,
    textTransform:'capitalize',
  },

  value:{
    flex:1,
    textAlign:'right',
    fontWeight:'600',
  },

});

export default DetailsScreen;