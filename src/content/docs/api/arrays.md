---
title: Arrays
description: Array-specific functions
---


Functions for working with arrays (`NSArray`).

## first

Returns the first element(s) of an array.

```objc
N* first = _.first(AI(5, 4, 3, 2, 1));
// => 5

A* firstThree = _.first(AI(5, 4, 3, 2, 1), 3);
// => [5, 4, 3]
```

**Alias:** `head`, `take`

## initial

Returns everything but the last entry.

```objc
A* result = _.initial(AI(5, 4, 3, 2, 1));
// => [5, 4, 3, 2]
```

## last

Returns the last element(s) of an array.

```objc
N* last = _.last(AI(5, 4, 3, 2, 1));
// => 1

A* lastThree = _.last(AI(5, 4, 3, 2, 1), 3);
// => [3, 2, 1]
```

## rest

Returns everything but the first entry.

```objc
A* result = _.rest(AI(5, 4, 3, 2, 1));
// => [4, 3, 2, 1]
```

**Alias:** `tail`, `drop`

## compact

Returns a copy with all falsy values removed.

```objc
A* result = _.compact(AA(@[@0, @1, @NO, @2, @"", @3]));
// => [1, 2, 3]
```

## flatten

Flattens a nested array.

```objc
A* result = _.flatten(AA(@[@[@1, @2], @[@3, @[@4]]]));
// => [1, 2, 3, 4]
```

## without

Returns a copy without the specified values.

```objc
A* result = _.without(AI(1, 2, 1, 0, 3, 1, 4), N.I(0), N.I(1));
// => [2, 3, 4]
```

## union

Returns the union of arrays (unique values).

```objc
A* result = _.union(AI(1, 2, 3), AI(101, 2, 1, 10), AI(2, 1));
// => [1, 2, 3, 101, 10]
```

## intersection

Returns values present in all arrays.

```objc
A* result = _.intersection(AI(1, 2, 3), AI(101, 2, 1, 10), AI(2, 1));
// => [1, 2]
```

## difference

Returns values from the first array not in the others.

```objc
A* result = _.difference(AI(1, 2, 3, 4, 5), AI(5, 2, 10));
// => [1, 3, 4]
```

## uniq

Returns a duplicate-free version.

```objc
A* result = _.uniq(AI(1, 2, 1, 3, 1, 4));
// => [1, 2, 3, 4]
```

**Alias:** `unique`

## zip

Merges arrays by index position.

```objc
A* result = _.zip(AA(@[@"moe", @"larry", @"curly"]),
                  AI(30, 40, 50),
                  AA(@[@YES, @NO, @NO]));
// => [["moe", 30, YES], ["larry", 40, NO], ["curly", 50, NO]]
```

## zipObject

Creates an object from arrays of keys and values.

```objc
O* result = _.zipObject(AA(@[@"moe", @"larry", @"curly"]), AI(30, 40, 50));
// => {moe: 30, larry: 40, curly: 50}
```

## indexOf

Returns the index of the first occurrence.

```objc
I index = _.indexOf(AI(1, 2, 3), N.I(2));
// => 1
```

## lastIndexOf

Returns the index of the last occurrence.

```objc
I index = _.lastIndexOf(AI(1, 2, 3, 1, 2, 3), N.I(2));
// => 4
```

## range

Generates a range of integers.

```objc
A* result = _.range(10);
// => [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]

A* result = _.range(1, 11);
// => [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

A* result = _.range(0, 30, 5);
// => [0, 5, 10, 15, 20, 25]
```
