---
title: Extensions
description: _.m-specific extensions beyond Underscore.js
---


These functions are _.m-specific additions not found in Underscore.js.

## isTruthy

Returns `YES` if the value is truthy (not nil, not empty, not zero).

```objc
B result = _.isTruthy(@"hello");
// => YES

B result = _.isTruthy(@"");
// => NO

B result = _.isTruthy(N.I(0));
// => NO
```

## isFalsy

Returns `YES` if the value is falsy.

```objc
B result = _.isFalsy(nil);
// => YES

B result = _.isFalsy(@"");
// => YES
```

## isDictionary

Returns `YES` if the value is an NSDictionary.

```objc
B result = _.isDictionary(OKV({@"a", N.I(1)}));
// => YES
```

## isBlock

Returns `YES` if the value is a block.

```objc
B result = _.isBlock(^{ NSLog(@"hello"); });
// => YES
```

## valueTester

Creates a block that tests values against a condition.

```objc
_TestBlock isEven = _.valueTester(^B(N* num) {
    return num.I % 2 == 0;
});

B result = isEven(N.I(4));
// => YES
```

## valueStringTester

Creates a block that tests string values.

```objc
_StringTestBlock startsWith = _.valueStringTester(^B(S* str) {
    return [str hasPrefix:@"foo"];
});
```

## setProps

Sets multiple properties on an object.

```objc
_.setProps(obj, OKV({@"name", @"moe"}, {@"age", N.I(50)}));
```

## classNames

Generates a class name string from conditionals (useful for CSS classes).

```objc
S* result = _.classNames(OKV(
    {@"btn", @YES},
    {@"btn-primary", @YES},
    {@"disabled", @NO}
));
// => "btn btn-primary"
```

## Iterator Extensions

### eachWithStop

Iterates with the ability to stop early.

### firstIterator / lastIterator / initialIterator / restIterator

Iterator versions of array functions for lazy evaluation.

```objc
// Process items one at a time
_Iterator iter = _.firstIterator(AI(1, 2, 3, 4, 5), 3);
while (iter.hasNext()) {
    id value = iter.next();
    // process value
}
```
