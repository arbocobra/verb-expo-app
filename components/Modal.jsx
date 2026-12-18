import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

const AlertModal = ({ modalActive, closeModal, exitTest }) => {
   return (
      <Modal animationType='slide' transparent={true} visible={modalActive}>
         <View style={styles.centreView}>
            <View style={styles.container}>
               <Text>Are you sure you want to exit the test?</Text>
               <View style={styles.row}>
                  <Pressable style={styles.button} onPress={exitTest}>
                     <Text style={styles.buttonText}>Exit</Text>
                  </Pressable>
                  <Pressable style={styles.button} onPress={closeModal}>
                     <Text>Cancel</Text>
                  </Pressable>
               </View>
            </View>
         </View>
      </Modal>
   );
};

export default AlertModal;

const styles = StyleSheet.create({
   centreView: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
   },
   container: {
      backgroundColor: '#fff',
      height: 150,
      width: '80%',
      justifyContent: 'center',
      alignItems: 'center',
      gap: 20,
      borderRadius: 5,
      borderWidth: 2,
      borderColor: '#c7c7c7',
   },
   row: { flexDirection: 'row', gap: 20 },
   button: {
      borderWidth: 1,
      borderColor: '#d4d4d4',
      backgroundColor: '#efefef',
      padding: 5,
      width: 70,
      fontWeight: 600,
      alignItems: 'center',
   },
   buttonText: {},
});
