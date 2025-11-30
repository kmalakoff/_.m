---
title: Functions
description: Function utilities
---


Utilities for working with blocks and functions.

## memoize

Caches the result of a function based on its arguments.

```objc
_MemoizeBlock fibonacci = _.memoize(^id(N* n) {
    return n.I < 2 ? n : N.I([fibonacci(N.I(n.I - 1)) intValue] +
                            [fibonacci(N.I(n.I - 2)) intValue]);
});
```

## delay

Invokes a block after a specified wait time (in milliseconds).

```objc
_.delay(^{
    NSLog(@"logged later");
}, 1000);
// => logs "logged later" after 1 second
```

## delayBackground

Like `delay`, but executes on a background queue.

```objc
_.delayBackground(^{
    [self performExpensiveOperation];
}, 1000);
// => executes on background thread after 1 second
```

## defer

Defers invoking the block until the current call stack has cleared.

```objc
_.defer(^{
    NSLog(@"deferred");
});
// => logs "deferred" after current execution
```

## deferBackground

Like `defer`, but executes on a background queue.

```objc
_.deferBackground(^{
    [self performExpensiveOperation];
});
// => executes on background thread after current call stack clears
```

## throttle

Creates a throttled version that only invokes at most once per wait period.

```objc
_ThrottledBlock throttled = _.throttle(^{
    [self updatePosition];
}, 100);
```

## debounce

Creates a debounced version that delays invoking until after wait milliseconds have elapsed since the last call.

```objc
_DebouncedBlock debounced = _.debounce(^{
    [self calculateLayout];
}, 300);
```

## once

Creates a version that can only be called once.

```objc
_OnceBlock initialize = _.once(^id{
    return [self createApplication];
});
```

## after

Creates a version that only runs after being called N times.

```objc
_AfterBlock renderNotes = _.after(notes.count, ^{
    [self render];
});

for (Note* note in notes) {
    [note asyncSave:^{ renderNotes(); }];
}
```

## wrap

Wraps a block inside another block.

```objc
S* (^hello)(S*) = ^S*(S* name) {
    return [NSString stringWithFormat:@"hello: %@", name];
};

_WrapBlock wrapped = _.wrap(hello, ^id(id func, ...) {
    return [NSString stringWithFormat:@"before, %@, after",
            ((S*(^)(S*))func)(@"moe")];
});

wrapped();
// => "before, hello: moe, after"
```

## compose

Returns the composition of a list of functions.

```objc
N* (^greet)(S*) = ...;
N* (^exclaim)(S*) = ...;

_ComposeBlock welcome = _.compose(greet, exclaim);
welcome(@"moe");
// => "hi: MOE!"
```
