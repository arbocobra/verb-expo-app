import { useTheme } from '@/app/ThemeContext';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

const Results = ({ results, resetApp, selectedCount }) => {
   const { theme } = useTheme();
   const correct = results.correct.length;
   const scoreBg = correct > 6 ? theme.secondary : correct < 4 ? theme.primary : theme.tertiary;
   const scoreFg = correct < 4 ? '#fff' : '#000';
   return (
      <View style={styles.container}>
         <View style={[styles.scoreContainer, { backgroundColor: scoreBg }]}>
            <Text style={[styles.score, { color: scoreFg }]}>{`${results.correct.length} / ${selectedCount}`}</Text>
            {/* <Text style={[styles.score, { color: scoreFg }]}>100/100</Text> */}
         </View>
         <ResultsBox banner={theme.secondary} results={results.correct} title='Correct' />
         <ResultsBox banner={theme.primary} results={results.incorrect} title='Incorrect' />
         <Pressable style={[styles.button, { backgroundColor: theme.secondaryDark }]} onPress={resetApp}>
            <Text style={styles.buttonText}>Reset Test</Text>
         </Pressable>
      </View>
   );
};

const ResultsBox = ({ banner, results, title }) => {
   return (
      <View style={styles.scoreBox}>
         <View style={[styles.banner, { backgroundColor: banner }]}>
            <Text style={styles.bannerText}>{title}</Text>
         </View>
         {results.length ? (
            <FlatList
               data={results}
               keyExtractor={(_, index) => index.toString()}
               renderItem={({ item }) => <ResultRow result={item} />}
            />
         ) : (
            <View style={[styles.item, { height: 20 }]}></View>
         )}
      </View>
   );
};

const ResultRow = ({ result }) => (
   <View style={styles.item}>
      <Text style={styles.itemText}>{result}</Text>
   </View>
);

export default Results;

const styles = StyleSheet.create({
   container: {
      paddingVertical: 45,
      paddingHorizontal: 30,
      alignItems: 'stretch',
      flex: 1,
      gap: 30,
   },
   scoreContainer: {
      alignSelf: 'center',
      width: 160,
      height: 160,
      borderRadius: '50%',
      alignItems: 'center',
      justifyContent: 'center',
   },
   score: {
      fontSize: 30,
      fontWeight: 600,
   },
   scoreBox: {
      borderWidth: 1,
      borderColor: '#d4d4d4',
      backgroundColor: '#efefef',
      borderRadius: 10,
      overflow: 'hidden',
   },
   banner: {
      padding: 10,
      width: '100%',
   },
   bannerText: {
      fontSize: 20,
      fontWeight: 600,
      color: '#fff',
   },
   item: {
      paddingHorizontal: 10,
      paddingVertical: 5,
      width: '100%',
      borderBottomWidth: 1,
      borderColor: '#d4d4d4',
   },
   itemText: {
      fontSize: 18,
      fontWeight: 300,
      textTransform: 'capitalize',
   },
   button: {
      padding: 15,
      alignSelf: 'center',
      borderRadius: 5,
   },
   buttonText: {
      color: '#fff',
      fontWeight: 600,
      fontSize: 18,
   },
});
