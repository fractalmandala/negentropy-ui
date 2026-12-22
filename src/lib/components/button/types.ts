type ButtonOptions = {
	disabled?: boolean
	focusableWhenDisabled?: boolean
	type?: "button" | "submit" | "reset"
	pendingAnnouncement?: string
	debug?: boolean
}

type ChangeSource = "mouse" | "touch" | "pen" | "keyboard" | "virtual" | "programmatic" | "agent"

type ActionDetails = {
	source: ChangeSource
}

type ButtonState = {
  /** Whether it's disabled, by the `disabled` option or a disabled fieldset around it. A running press shows in `pending` instead. */
  disabled: boolean
  /** Whether the Promise the last press returned is still running. Presses do nothing meanwhile. */
  pending: boolean
  /** Why the last press failed: what its handler threw, or its Promise rejected with. Cleared by the next press. */
  error: unknown
}