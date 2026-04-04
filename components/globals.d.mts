import {
	Controller as ControllerT,
	Controllers as ControllersT,
} from '../client/src/controllers.mjs';

declare global {
 	var Controller: typeof ControllerT;
	var Controllers: typeof ControllersT;
	type $Element = ZeptoCollection;
	var expose: (name: string, symbol: unknown) => void;
	var toCamelCase: (text: string) => string;
	var toKebabCase: (text: string) => string;
	var toSnakeCase: (text: string) => string;
}
