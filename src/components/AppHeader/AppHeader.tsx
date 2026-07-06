import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
} from 'react-native';

import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

import styles from './AppHeader.styles';

interface Props {
  title: string;
  onBack?: () => void;
}

const AppHeader = ({ title, onBack }: Props) => {

  return (

    <View style={styles.container}>

      {onBack && (

        <TouchableOpacity
          onPress={onBack}
          style={styles.backButton}
        >

          <MaterialIcons
            name="arrow-back"
            size={28}
            color="#111827"
          />

        </TouchableOpacity>

      )}

      <Text style={styles.title}>
        {title}
      </Text>

    </View>

  );

};

export default AppHeader;