---
title: Installation
description: How to install _.m in your project
---


## CocoaPods

Add _.m and its dependency to your `Podfile`:

```ruby
platform :ios
pod '_.m', '~> 0.1.0'
pod 'SubjectiveScript.m', '~> 0.1.0'
```

Then run:

```bash
pod install
```

Use the generated `.xcworkspace` file for your project.

## From GitHub

1. Clone the repository:

```bash
git clone https://github.com/kmalakoff/_.m.git
```

2. Add files from the `Lib` directory to your Xcode project

3. Add [SubjectiveScript.m](https://github.com/kmalakoff/SubjectiveScript.m) files from the Pods folder (or get from GitHub)

4. Import the header where needed:

```objc
#import "Underscore.h"
```

## Requirements

- **ARC must be enabled**
- iOS 5.0+ or macOS 10.7+

## Dependencies

_.m leverages:
- [SubjectiveScript.m](https://github.com/kmalakoff/SubjectiveScript.m) - For JavaScript-like syntax in Objective-C
- [QUnit.m](https://github.com/nicklockwood/QUnit.m) - For unit testing (development only)
