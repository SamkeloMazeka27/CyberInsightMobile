import { StyleSheet } from 'react-native';

import { COLORS } from '../../utils/theme/colors';
import { SPACING } from '../../utils/theme/spacing';
import { TYPOGRAPHY } from '../../utils/theme/typography';

export default StyleSheet.create({

  container: {

    flex: 1,

    backgroundColor: COLORS.background,

    padding: SPACING.md,

  },

  domain: {

    fontSize: TYPOGRAPHY.body,

    fontWeight: '600',

    color: COLORS.text,

    marginBottom: SPACING.lg,

  },

  breakdownItem: {

    fontSize: TYPOGRAPHY.small,

    color: COLORS.text,

    marginBottom: SPACING.sm,

  },

  spacer: {

    height: SPACING.xxl,

  },

});