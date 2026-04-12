import {
	Controller as ControllerT,
	Controllers as ControllersT,
} from '../client/src/controllers.mjs';
import * as IOT from '../client/src/io.mjs';

declare global {
 	var Controller: typeof ControllerT;
	var Controllers: typeof ControllersT;
	var IO: typeof IOT;
	type $Element = ZeptoCollection;
	var expose: (name: string, symbol: unknown) => void;
	var toCamelCase: (text: string) => string;
	var toKebabCase: (text: string) => string;
	var toSnakeCase: (text: string) => string;
}
