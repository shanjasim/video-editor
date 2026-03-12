import { hasEffect, registerEffect } from "../registry";
import { blurEffectDefinition } from "./blur";
import { presetEffectDefinitions } from "./presets";

const defaultEffects = [blurEffectDefinition, ...presetEffectDefinitions];

export function registerDefaultEffects(): void {
	for (const definition of defaultEffects) {
		if (hasEffect({ effectType: definition.type })) {
			continue;
		}
		registerEffect({ definition });
	}
}
