import React from 'react';
import {
    TouchableOpacity,
    View,
    Text,
    StyleSheet,
} from 'react-native';

import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import StatusBadge from '../../../components/StatusBadge/StatusBadge';




interface Props {
    title: string;
    subtitle: string;
    icon: string;
    color: string;
    onPress: () => void;
}

const ModuleCard = ({
    title,
    subtitle,
    icon,
    color,
    onPress,
}: Props) => {
    return (
        <TouchableOpacity
            style={styles.card}
            onPress={onPress}
            activeOpacity={0.8}
        >
            <View
                style={[
                    styles.iconContainer,
                    { backgroundColor: color + '20' },
                ]}
            >
                <MaterialIcons
                    name={icon}
                    size={30}
                    color={color}
                />
            </View>

            <Text style={styles.title}>
                {title}
            </Text>

            <View style={{ flex: 1 }}>

                <Text style={styles.subtitle}>
                    {subtitle}
                </Text>

                <StatusBadge
                    label={subtitle}
                    success={subtitle === 'Healthy'}
                />

            </View>

            <MaterialIcons
                name="chevron-right"
                size={22}
                color="#9CA3AF"
            />
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({

    card: {

        backgroundColor: '#fff',

        borderRadius: 18,

        padding: 18,

        marginBottom: 16,

        flexDirection: 'row',

        alignItems: 'center',

        elevation: 2,

    },

    iconContainer: {

        width: 56,

        height: 56,

        borderRadius: 28,

        justifyContent: 'center',

        alignItems: 'center',

        marginRight: 16,

    },

    title: {

        flex: 1,

        fontSize: 17,

        fontWeight: '700',

        color: '#111827',

    },

    subtitle: {
        color: '#6B7280',
        fontSize: 13,
        marginTop: 4,
    },

   

});

export default ModuleCard;