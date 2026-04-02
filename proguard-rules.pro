# Haulix SJ — extra rules appended to app proguard (R8)
# Hermes
-keep class com.facebook.hermes.unicode.** { *; }
-keep class com.facebook.jni.** { *; }
-keep class com.facebook.react.turbomodule.** { *; }

# Reanimated
-keep class com.swmansion.reanimated.** { *; }
-keep class com.swmansion.worklets.** { *; }

# OkHttp (transitive)
-dontwarn okhttp3.**
-dontwarn okio.**

-keepattributes SourceFile,LineNumberTable
-renamesourcefileattribute SourceFile
