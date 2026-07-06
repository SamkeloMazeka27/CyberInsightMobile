import React from 'react';
import {
TouchableOpacity,
Text,
} from 'react-native';

import styles from './PrimaryButton.styles';

interface Props{

title:string;

onPress:()=>void;

}

const PrimaryButton=({

title,

onPress,

}:Props)=>{

return(

<TouchableOpacity

style={styles.button}

onPress={onPress}

activeOpacity={0.8}

>

<Text style={styles.text}>

{title}

</Text>

</TouchableOpacity>

);

};

export default PrimaryButton;