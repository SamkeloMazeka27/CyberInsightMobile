import React from 'react';
import {
    View,
    Text,
    TouchableOpacity,
} from 'react-native';

import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

import styles from './QuickActions.styles';

interface Props {
    navigation: any;
}

const QuickActions = ({ navigation }: Props) => {

    return (

        <View style={styles.container}>

            <Text style={styles.title}>
                Quick Actions
            </Text>

            <View style={styles.row}>

                <TouchableOpacity
                    style={styles.card}
                    onPress={() => navigation.navigate('Scan')}
                >

                    <MaterialIcons
                        name="travel-explore"
                        size={32}
                        color="#0A4C81"
                    />

                    <Text style={styles.cardTitle}>
                        New Scan
                    </Text>

                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.card}
                    onPress={() => navigation.navigate('History')}
                >

                    <MaterialIcons
                        name="history"
                        size={32}
                        color="#0A4C81"
                    />

                    <Text style={styles.cardTitle}>
                        History
                    </Text>

                </TouchableOpacity>

            </View>

            <View style={styles.row}>

                <TouchableOpacity
                    style={styles.card}
                    onPress={() => navigation.navigate('Profile')}
                >

                    <MaterialIcons
                        name="person"
                        size={32}
                        color="#0A4C81"
                    />

                    <Text style={styles.cardTitle}>
                        Profile
                    </Text>

                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.card}
                    onPress={() => navigation.navigate('Scan')}
                >

                    <MaterialIcons
                        name="security"
                        size={32}
                        color="#0A4C81"
                    />

                    <Text style={styles.cardTitle}>
                        Security Check
                    </Text>

                </TouchableOpacity>

            </View>

        </View>

    );

};

export default QuickActions;