<script lang="ts">
  import {
    NavigationMenu,
    NavigationMenuList,
    NavigationMenuItem,
    NavigationMenuTrigger,
    NavigationMenuContent,
    NavigationMenuLink,
    NavigationMenuViewport,
    createNavigationMenuController,
  } from "#lib/components/navigation-menu"
  import { Button } from "#lib/components/button"

  const nav = createNavigationMenuController()
</script>

<div class="flex min-h-48 w-full flex-col items-start gap-3">
  <div class="flex flex-wrap items-center gap-2">
    <Button tone="outline" onclick={() => nav.setValue("components")}>Browse Components</Button>
    <Button tone="ghost" onclick={() => nav.focus()}>Focus the navigation</Button>
    <Button tone="ghost" onclick={() => nav.close()}>Close</Button>
  </div>
  <NavigationMenu aria-label="Main" controller={nav}>
    <NavigationMenuList>
      <NavigationMenuItem value="components">
        <NavigationMenuTrigger>Components</NavigationMenuTrigger>
        <NavigationMenuContent>
          <ul class="grid w-56 gap-1">
            <li><NavigationMenuLink href="/docs/menu">Menu</NavigationMenuLink></li>
            <li><NavigationMenuLink href="/docs/menubar">Menubar</NavigationMenuLink></li>
          </ul>
        </NavigationMenuContent>
      </NavigationMenuItem>
      <NavigationMenuItem value="guides">
        <NavigationMenuTrigger>Guides</NavigationMenuTrigger>
        <NavigationMenuContent>
          <ul class="grid w-56 gap-1">
            <li><NavigationMenuLink href="/docs/field">Field</NavigationMenuLink></li>
          </ul>
        </NavigationMenuContent>
      </NavigationMenuItem>
    </NavigationMenuList>
    <NavigationMenuViewport />
  </NavigationMenu>
</div>
