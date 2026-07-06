import React from 'react';
import { View } from 'react-native';

import styles from './InfoCard.styles';

interface Props {
  children: React.ReactNode;
}

const InfoCard = ({ children }: Props) => {
  return (
    <View style={styles.card}>
      {children}
    </View>
  );
};

export default InfoCard;