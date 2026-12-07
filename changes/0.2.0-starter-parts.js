/* Starter parts added or changed in version 0.2.0 (in review): Toast, Empty state and Bottom sheet are new; the Switch knob and the Chip fill changed. */
CHANGES.push({"v":"0.2.0","kind":"new","page":"toast","what":"A short message at the top of the screen: info, success or error, with one action word at most."});
CHANGES.push({"v":"0.2.0","kind":"new","page":"emptystate","what":"An icon, a title, a small line and a Button for an empty list, no results or an error. On a screen it centers itself between the top bar and the nav bar."});
CHANGES.push({"v":"0.2.0","kind":"new","page":"bottomsheet","what":"A panel from the bottom over a dim layer: a handle, a title if needed, and a list or actions."});
CHANGES.push({"v":"0.2.0","kind":"fixed","page":"switch","area":"color","token":"switch.on.knob","before":"surface.overlay","after":"icon.onColor","what":"The knob stays white in dark mode."});
CHANGES.push({"v":"0.2.0","kind":"fixed","page":"switch","area":"color","token":"switch.off.knob","before":"surface.overlay","after":"icon.onColor","what":"The knob stays white in dark mode."});
CHANGES.push({"v":"0.2.0","kind":"changed","page":"chip","area":"color","token":"chip.bg.default","before":"surface.overlay","after":"removed (no fill)","what":"Default has no fill, only the border."});
CHANGES.push({"v":"0.2.0","kind":"changed","page":"chip","area":"color","token":"chip.bg.pressed","before":"action.neutral.subtle.default","after":"action.neutral.subtle.pressed","what":"Pressed uses the neutral action color, so it shows in dark mode too."});
CHANGES.push({"v":"0.2.0","kind":"changed","page":"button","what":"Each variant (primary, secondary, ghost) is now its own block with its own token table."});
CHANGES.push({"v":"0.2.0","kind":"changed","page":"iconbutton","what":"Shown as variant blocks; sample-only options are pickers."});
CHANGES.push({"v":"0.2.0","kind":"changed","page":"avatar","what":"Takes an optional photo: avatar(text, size, photo). Initials when there is no photo."});
CHANGES.push({"v":"0.2.0","kind":"changed","page":"listitem","what":"Smaller parts inside (Badge, Switch) are marked by name; a Uses list links to them."});
CHANGES.push({"v":"0.2.0","kind":"changed","page":"topbar","what":"The Icon buttons inside are marked by name; a Uses list links to them."});
CHANGES.push({"v":"0.2.0","kind":"changed","page":"navbar","what":"Shown as variant blocks; sample-only options are pickers."});
CHANGES.push({"v":"0.2.0","kind":"changed","page":"card","what":"The List items inside are marked by name; a Uses list links to them."});
CHANGES.push({"v":"0.2.0","kind":"changed","page":"bottomsheet","what":"The storybook shows only the dim layer and the sheet, with a small \"dim 50%\" tag on the dim layer, and no text of a fake page under it."});
