import {StyleSheet} from 'react-native';

import {COLORS} from '../../utils/theme/colors';

import {SPACING} from '../../utils/theme/spacing';

import {RADIUS} from '../../utils/theme/radius';

export default StyleSheet.create({

button:{

backgroundColor:COLORS.primary,

padding:SPACING.md,

borderRadius:RADIUS.lg,

alignItems:'center',

},

text:{

color:'#fff',

fontWeight:'700',

fontSize:16,

},

});