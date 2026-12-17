import SelectionContainer from '@/components/SelectionContainer';
import TestContainer from '@/components/TestContainer';
import { useUpdateDisplay } from '@/hooks/useUpdateDisplay';

import { Image, StyleSheet, View } from 'react-native';

import backgroundImagePath from '@/assets/images/pattern_600.png';


const MainAppContent = () => {
// const MainAppContent = ({resetTest, renderKey}:{resetTest:() => void, renderKey:number}) => {
   const { isActive, completeSelection, resetApp, applyFilter, tense, verb, questions, selectedCount, reset, setResetTest,
      setResetSelection } = useUpdateDisplay();

   return (
      <View style={styles.container}>
         <Image style={styles.background} source={backgroundImagePath} />
         <View style={styles.innerContainer}>
            {isActive ?
               <TestContainer selectedCount={selectedCount} resetApp={resetApp} questions={questions} totalCount={questions.length} reset={reset} setResetTest={setResetTest} /> :
               <SelectionContainer completeSelection={completeSelection} tense={tense} verb={verb} applyFilter={applyFilter} resetApp={resetApp} reset={reset} setResetSelection={setResetSelection} />
            }
         </View>
       </View>
   );
}

export default MainAppContent;

const styles = StyleSheet.create({
   container: {
      width: '100%', position: 'relative', flex: 1, overflowX: 'hidden', height: '100%', justifyContent: 'flex-end'
   },
   background: {
      position:'absolute', inset: 0, height: '100%', objectFit: 'cover'
   },
   innerContainer: {
      height: '92%', width: '100%', backgroundColor: '#fff', borderTopLeftRadius: 24, borderTopRightRadius: 24
   },
})