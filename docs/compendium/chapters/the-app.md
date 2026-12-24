---
title: What the app does
summary: A tour of Light of Advent as you use it, with the code behind each part.
shots: 390-light-1-home, 390-light-3-prayers
---
Light of Advent is an Advent wreath prayer companion. It knows the Advent season from the phone's clock, lights the wreath week by week, gives each day its own prayers, and keeps track of the days prayed. Everything stays on the phone.

!shot 390-light-1-home | The home screen on Christmas Eve, with a well-used Advent behind it

## The home screen

| You see | Code |
|---|---|
| The day's title ("Christmas Eve", "Third Sunday of Advent (Gaudete)") and how many days to Christmas | [[drawToday]], [[dayTitle]] |
| The wreath, its candles lit for the week, the next one waiting to be tapped | [[wreathSvg]], [[wreathState]], [[onCandle]] |
| Pray today's prayers, or Mark today prayed (from a printed booklet) | [[openPrayers]], [[openMark]] |
| Today's intention | [[drawIntent]] |
| A gentle note after a missed day | [[drawDailyNote]] |
| This Advent's numbers: days, streaks, Sundays | [[drawStats]] |
| The Advent calendar, Sundays ringed, Gaudete in rose | [[drawCal]] |
| Past Advents, for comparison | [[drawHist]] |
| 26 achievements | [[drawBadges]] |

## The prayers

!shot 390-light-3-prayers | The prayers sheet: a row of icons per section, and the next prayer's words in a box you can swipe

Each day's prayers are a list of sections, in order: the Sign of the Cross; the Blessing of the Wreath on the First Sunday; the day's Scripture; lighting the candles with the week's versicle; the Sunday collect; the O Antiphon from December 17 to 23; the Our Father, Hail Mary and Glory Be; the Alma Redemptoris Mater; and the St. Andrew Christmas Novena from November 30. Then the **Amen** button, which counts the day.

- **English or Latin**, and in English, the **Douay-Rheims or the World English Bible** for Scripture.
- **Family mode** puts Leader, All or Reader before each line.
- **One prayer at a time**: tap each prayer's icon, swipe the next-prayer box, or press ✕ on a game controller.
- **Pick up where you left off**: close the prayers halfway and they reopen at the next prayer.

## Around it

A **PIN lock**, **backups** to a file, an **intentions journal**, **reflections** for any day, **light and dark** themes, **installing** to the home screen, and working **offline**. On Christmas Day the white Christ candle is lit and the Christmas prayers are said.
