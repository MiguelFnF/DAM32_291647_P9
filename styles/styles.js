import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f6f6fa',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: 50,
    paddingHorizontal: 10,
  },
  title: {
    fontSize: 22,
    marginBottom: 25,
    fontWeight: 'bold',
    color: '#22223b',
    letterSpacing: 1,
    textAlign: 'center',
  },
  itemContainer: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 18,
    marginBottom: 18,
    alignItems: 'center',
    width: 340,
    shadowColor: '#22223b',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.13,
    shadowRadius: 8,
    elevation: 7,
  },
  itemText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#4a4e69',
    marginBottom: 10,
    letterSpacing: 0.5,
  },
  itemImage: {
    width: 260,
    height: 150,
    borderRadius: 14,
    marginBottom: 8,
    backgroundColor: '#e9ecef',
  },
});

export default styles;