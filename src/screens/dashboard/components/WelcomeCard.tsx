import React from 'react';
import {
    View,
    Text,
} from 'react-native';

import styles from './WelcomeCard.styles';

const WelcomeCard = () => {

    const hour = new Date().getHours();

    let greeting = 'Good Evening';

    if (hour < 12) {
        greeting = 'Good Morning';
    } else if (hour < 17) {
        greeting = 'Good Afternoon';
    }

    return (

        <View style={styles.container}>

            <Text style={styles.greeting}>
                {greeting}
            </Text>

            <Text style={styles.name}>
                Kevin 👋
            </Text>

            <Text style={styles.subtitle}>
                CyberInsight Security Platform
            </Text>

        </View>

    );

};

export default WelcomeCard;