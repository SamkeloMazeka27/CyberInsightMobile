import React from 'react';
import {
    TouchableOpacity,
    View,
    Text,
} from 'react-native';
import styles from "./ModuleCard.styles";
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
    activeOpacity={0.8}
    onPress={() => {
        console.log("CARD PRESSED");
        onPress();
    }}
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



export default ModuleCard;