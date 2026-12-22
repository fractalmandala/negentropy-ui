<script lang="ts">
  import { ChevronDown } from "@lucide/svelte"
  import {
    NavigationMenu,
    NavigationMenuList,
    NavigationMenuItem,
    NavigationMenuTrigger,
    NavigationMenuContent,
    NavigationMenuLink,
    NavigationMenuViewport,
  } from "#lib/components/navigation-menu"
</script>

<div class="flex min-h-64 w-full flex-col items-start gap-3">
  <NavigationMenu orientation="vertical" aria-label="Sections">
    <NavigationMenuList>
      <NavigationMenuItem value="guides">
        <NavigationMenuTrigger>Guides <ChevronDown aria-hidden="true" /></NavigationMenuTrigger>
        <NavigationMenuContent>
          <ul class="grid w-56 gap-1">
            <li><NavigationMenuLink href="/docs/button">Button</NavigationMenuLink></li>
            <li><NavigationMenuLink href="/docs/input">Input</NavigationMenuLink></li>
            <li><NavigationMenuLink href="/docs/field">Field</NavigationMenuLink></li>
          </ul>
        </NavigationMenuContent>
      </NavigationMenuItem>
      <NavigationMenuItem value="overlays">
        <NavigationMenuTrigger>Overlays <ChevronDown aria-hidden="true" /></NavigationMenuTrigger>
        <NavigationMenuContent>
          <ul class="grid w-56 gap-1">
            <li><NavigationMenuLink href="/docs/dialog">Dialog</NavigationMenuLink></li>
            <li><NavigationMenuLink href="/docs/drawer">Drawer</NavigationMenuLink></li>
            <li><NavigationMenuLink href="/docs/menu">Menu</NavigationMenuLink></li>
          </ul>
        </NavigationMenuContent>
      </NavigationMenuItem>
      <NavigationMenuItem>
        <NavigationMenuLink href="/docs/tabs">Tabs</NavigationMenuLink>
      </NavigationMenuItem>
    </NavigationMenuList>
    <NavigationMenuViewport side="right" sideOffset={8} />
  </NavigationMenu>
</div>
