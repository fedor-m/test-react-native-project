import { StyleSheet } from 'react-native';

export const globalStyles = StyleSheet.create({
  text: {
    fontSize: 14,
    fontFamily: 'Roboto-Regular',
    fontWeight: 400,
  },
  h1: {
    fontSize: 22,
    fontFamily: 'Roboto-Bold',
    fontWeight: 700,
    textAlign: 'center',
  },
  h2: {
    fontSize: 20,
    fontFamily: 'Roboto-Bold',
    fontWeight: 700,
    textAlign: 'center',
  },
  h3: {
    fontSize: 18,
    fontFamily: 'Roboto-Bold',
    fontWeight: 700,
    textAlign: 'center',
  },
  container: {
    flex: 1,
    width: '100%',
    paddingLeft: 20,
    paddingRight: 20,
    marginLeft: 'auto',
    marginRight: 'auto',
    marginTop: 60,
  },
});
