import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Dimensions,
  StyleSheet,
  Text,
  View,
} from 'react-native';

const SCREEN_WIDTH = Dimensions.get('window').width;
const ITEM_WIDTH = SCREEN_WIDTH * 0.7;
const SPACING = 15;

const pages = [
  { id: 1, color: '#FF6347', label: 'Page 1' },
  { id: 2, color: '#1E90FF', label: 'Page 2' },
  { id: 3, color: '#32CD32', label: 'Page 3' },
  { id: 4, color: '#FFD700', label: 'Page 4' },
  { id: 5, color: '#8A2BE2', label: 'Page 5' },
];

export default function HorizontalScroll() {
  const scrollX = useRef(new Animated.Value(0)).current;
  const scrollRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      const nextIndex = (currentIndex + 1) % pages.length;
      scrollRef.current.scrollTo({ x: nextIndex * (ITEM_WIDTH + SPACING), animated: true });
      setCurrentIndex(nextIndex);
    }, 3000);

    return () => clearInterval(interval);
  }, [currentIndex]);

  return (
    <View style={styles.container}>
      <Animated.ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled={false}
        showsHorizontalScrollIndicator={false}
        scrollEventThrottle={16}
        decelerationRate="fast"
        snapToInterval={ITEM_WIDTH + SPACING}
        contentContainerStyle={{ paddingHorizontal: (SCREEN_WIDTH - ITEM_WIDTH) / 2 }}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: true }
        )}
      >
        {pages.map((page, index) => {
          const inputRange = [
            (index - 1) * (ITEM_WIDTH + SPACING),
            index * (ITEM_WIDTH + SPACING),
            (index + 1) * (ITEM_WIDTH + SPACING),
          ];

          const scale = scrollX.interpolate({
            inputRange,
            outputRange: [0.9, 1, 0.9],
            extrapolate: 'clamp',
          });

          return (
            <Animated.View
              key={page.id}
              style={[
                styles.page,
                {
                  backgroundColor: page.color,
                  transform: [{ scale }],
                },
              ]}
            >
              <Text style={styles.text}>{page.label}</Text>
            </Animated.View>
          );
        })}
      </Animated.ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 60,
    height: 240,
    backgroundColor:'#fff',
    shadowColor:'rgba(0,0,0,0.3)',
    shadowOpacity:0.3,
    elevation:5,
    width:'90%',
    marginLeft:20,
    borderRadius:12

  
  },
  page: {
    width: ITEM_WIDTH,
    marginRight: SPACING,
    height: '60%',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 8,
     marginTop: 50,
    
  },
  text: {
    fontSize: 26,
    color: '#fff',
    fontWeight: 'bold',
  },
});
