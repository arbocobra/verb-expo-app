import AlertModal from '@/components/Modal';
import { useTestStatus } from '@/hooks/useTestStatus';
import { StyleSheet, Text, View } from 'react-native';
import Footer from './Footer';
import Question from './Question';
import Results from './Results';

const TestContainer = ({ selectedCount, resetApp, questions, totalCount, reset, setResetTest }) => {
   const {
      currentCount,
      handleResponse,
      testActive,
      questionIndexArray,
      results,
      exitTest,
      modalActive,
      launchModal,
      closeModal,
   } = useTestStatus(totalCount, selectedCount, reset, setResetTest);

   if (testActive) {
      return (
         <View style={styles.root}>
            <View style={styles.container}>
               {/* <Header /> */}
               {questions.length && questionIndexArray.length && currentCount ? (
                  <Question
                     question={questions[questionIndexArray[currentCount - 1]]}
                     handleResponse={handleResponse}
                     currentQuestionCount={currentCount}
                     resetApp={resetApp}
                  />
               ) : (
                  <Text>Loading...</Text>
               )}
               {/* <Pressable style={{ border: '1px solid black', padding: 10 }} onPress={resetTest}>
                  <Text style={{ fontSize: 18, fontWeight: 600 }}>Reset</Text>
               </Pressable> */}
               <AlertModal exitTest={exitTest} modalActive={modalActive} closeModal={closeModal} />
               <Footer questionCount={selectedCount} currentCount={currentCount} exitTest={launchModal} />
            </View>
         </View>
      );
   } else {
      return <Results results={results} selectedCount={selectedCount} resetApp={resetApp} />;
   }
};

export default TestContainer;

const styles = StyleSheet.create({
   root: { flex: 1 },
   container: {
      flex: 1,
   },
   text: {
      fontSize: 18,
      fontWeight: 600,
   },
});
