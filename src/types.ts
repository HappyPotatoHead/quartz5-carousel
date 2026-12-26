export type {
    BuildCtx,
    ChangeEvent,
    CSSResource,
    JSResource,
    ProcessedContent,
    QuartzEmitterPlugin,
    QuartzEmitterPluginInstance,
    QuartzFilterPlugin,
    QuartzFilterPluginInstance,
    QuartzPluginData,
    QuartzTransformerPlugin,
    QuartzTransformerPluginInstance,
    StaticResources,
    PageMatcher,
    PageGenerator,
    VirtualPage,
    QuartzPageTypePlugin,
    QuartzPageTypePluginInstance,
} from "@quartz-community/types";

export interface sidebarCarousel {
    /** Text to prefix before the title */
    prefix?: string;
    /** Text to suffix after the title */
    suffix?: string;
    /** CSS class name to apply */
    className?: string;
}
