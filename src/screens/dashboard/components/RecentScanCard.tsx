import React from 'react';
import {
    View,
    Text,
    TouchableOpacity,
} from 'react-native';

import InfoCard from '../../../components/InfoCard/InfoCard';

import styles from './RecentScanCard.styles';

interface Props {
    navigation: any;
}

const RecentScanCard = ({ navigation }: Props) => {

    return (

        <View style={styles.container}>

            <Text style={styles.heading}>
                Latest Scan
            </Text>

            <InfoCard>

                <Text style={styles.empty}>
                    No scans available yet.
                </Text>

                <TouchableOpacity
                    style={styles.button}
                    onPress={() => navigation.navigate('Scan')}
                >

                    <Text style={styles.buttonText}>
                        Start First Scan
                    </Text>

                </TouchableOpacity>

            </InfoCard>

        </View>

    );

};

export default RecentScanCard;