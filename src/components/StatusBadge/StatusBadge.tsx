import React from 'react';
import {
View,
Text,
} from 'react-native';

import styles from './StatusBadge.styles';

interface Props{

label:string;

success:boolean;

}

const StatusBadge=({

label,

success,

}:Props)=>{

return(

<View

style={[

styles.badge,

{

backgroundColor:

success

?

'#DCFCE7'

:

'#FEF3C7',

},

]}

>

<Text

style={[

styles.text,

{

color:

success

?

'#15803D'

:

'#B45309',

},

]}

>

{label}

</Text>

</View>

);

};

export default StatusBadge;