import React from 'react';
import {
    View,
    Text,
} from 'react-native';

import InfoCard from '../../../components/InfoCard/InfoCard';

import styles from './OverallScoreCard.styles';

const OverallScoreCard = () => {

    const score = 0;

    return (

        <InfoCard>

            <Text style={styles.title}>
                Overall Security
            </Text>

            <View style={styles.row}>

                <View style={styles.circle}>

                    <Text style={styles.score}>
                        {score}
                    </Text>

                    <Text style={styles.outOf}>
                        /100
                    </Text>

                </View>

                <View style={styles.details}>

                    <Text style={styles.grade}>
                        Grade -
                    </Text>

                    <Text style={styles.risk}>
                        No scans yet
                    </Text>

                </View>

            </View>

        </InfoCard>

    );

};

export default OverallScoreCard;