import React from 'react';
import { Text } from 'react-native';

import styles from './SectionTitle.styles';

interface Props{

title:string;

}

const SectionTitle=({title}:Props)=>{

return(

<Text style={styles.title}>

{title}

</Text>

);

};

export default SectionTitle;