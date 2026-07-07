import React, { useEffect, useState } from 'react';

import { authService } from '../../../services/authService';
import {
    View,
    Text,
} from 'react-native';

import styles from './WelcomeCard.styles';

const WelcomeCard = () => {

    const [firstName, setFirstName] = useState("User");

    useEffect(() => {
        loadUser();
    }, []);

    const loadUser = async () => {
        try {
            const user = await authService.getCurrentUser();

            setFirstName(user.first_name);

        } catch (error) {
            console.log(error);
        }
    };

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
                {firstName} 
            </Text>

            <Text style={styles.subtitle}>
                CyberInsight Security Platform
            </Text>

        </View>

    );

};

export default WelcomeCard;