export interface EngineProps {
	page: ResponsePage;
	pageKey: ScreenType;
	loading: boolean;
}
export enum ComponentType {
	EVENT_GROUP = 'dynamic-page.event-group',
	BANNER = 'dynamic-page.banner',
	SEARCH_BAR = 'dynamic-page.search-bar',
	CATEGORY_GROUP = 'dynamic-page.event-category-group',
	VIDEO_GROUP = 'dynamic-page.video-group',
}
export enum CardType {
	PROMOTIONAL_CARD = 'PromotionalCard',
	FEATURE_CARD = 'FeatureCard',
	BANNER_CARD = 'BannerCard',
	MARKETING_CARD = 'MarketingCard',
	EVENT_CARD = 'EventCard',
	VIDEO_CARD = 'VideoCard',
}
export enum ScreenType {
	HOME_PAGE = 'homepage',
	MARKET_PAGE = 'marketpage',
	PROFILE_LEARN_PAGE = 'profile_learn',
}
export enum GroupType {
	HIGHLIGHTED = 'HIGHLIGHTED',
	RECENTLY_TRADED = 'RECENTLY_TRADED',
	RECENTLY_VIEWED = 'RECENTLY_VIEWED',
	ALL_EVENTS = 'ALL_EVENTS',
}
export enum NavigationType {
	EXTERNAL_LINK = 'external_link',
	IN_APP = 'in_app',
	DEEPLINK = 'deeplink',
}
export enum BannerImageAlignment {
	LEFT = 'left',
	RIGHT = 'right',
}
export enum BannerSubType {
	NONE = 'none',
	TEXT_BANNER = 'text_banner',
	UNCLAIMED_VOUCHER = 'unclaimed_voucher',
	SIGN_UP_HERE = 'sign_up_here',
	IMAGE_BANNER = 'image_banner',
}
export enum ButtonType {
	PRIMARY = 'Primary',
	PRIMARY_SMALL = 'PrimarySmall',
	LINK_BUTTON = 'LinkButton',
	BANNER_BUTTON = 'BannerButton',
	OUTLINE_BUTTON = 'OutLineButton',
}
export enum ButtonImagePosition {
	LEFT = 'left',
	RIGHT = 'right',
}
export enum EventType {
	SMALL = 'small',
	MEDIUM = 'medium',
	LARGE = 'large',
}
export enum EventButtonType {
	NONE = 'none',
	YES_NO = 'btn_yes_no',
	TRADE = 'btn_trade',
}
export enum EventTitleType {
	NONE = 'none',
	SHORT = 'short',
	FULL = 'full',
}
export enum EventSubTitleType {
	NONE = 'none',
	SHORT = 'short',
	FULL = 'full',
}
export enum DimensionFactor {
	ABSOLUTE = 'absolute',
	DYNAMIC = 'dynamic',
	WIDTH_PIXEL = 'width_pixel', // width and height will be calculated based on widthPixel
	HEIGHT_PIXEL = 'height_pixel', // width and height will be calculated based on heightPixel
}
export interface ResponsePage {
	data: Daum[];
	meta: Meta;
}
export type PageVersion = 'v1' | 'v2';
export interface Daum {
	id: number;
	attributes: Attributes;
}
export interface Attributes {
	key: ScreenType;
	createdAt: string;
	updatedAt: string;
	publishedAt: string;
	version: PageVersion;
	components: Component[];
}
// export interface ThumbnailProps {
// 	url: string;
// 	width: number;
// 	height: number;
// 	dimension_factor: DimensionFactor;
// 	alignment: ImageAlignment;
// 	resize_mode: ImageResizeMode;
// }
// export interface VideoCard {
// 	thumbnail: ThumbnailProps;
// 	play_thumbnail: ThumbnailProps;
// 	video_url: string;
// 	description?: string;
// }
export interface Component {
	id: number;
	__component: ComponentType;
	type?: CardType;
	show_pagination_dots?: boolean;
	auto_rotate?: boolean;
	banner_attributes?: BannerAttribute[];
	max_count?: number;
	group_type?: GroupType;
	events?: Events;
	label?: Label;
	cta?: Cta;
	icon_url?: string;
	placeholder_text?: string;
	deeplink_url?: string;
	show_thumbnail?: boolean;
	show_title?: boolean;
}
export interface BannerAttribute {
	id: number;
	navigate_to: string;
	navigation_type: NavigationType;
	title: string;
	title_color: string;
	subtitle?: string;
	subtitle_color: string;
	bg_color: string;
	image_url: string;
	image_alignment?: BannerImageAlignment;
	sub_type: BannerSubType;
	button_attributes?: ButtonAttributes;
	image_attributes: ImageAttributes;
}
export interface ImageAttributes {
	alignment: BannerImageAlignment;
	dimension_factor: DimensionFactor;
	height: number;
	id: number;
	resize_mode: ImageResizeMode;
	url: string;
	width: number;
}
export enum ImageResizeMode {
	COVER = 'cover',
	CONTAIN = 'contain',
	CENTER = 'center',
	STRETCH = 'stretch',
}
export interface ButtonAttributes {
	id: number;
	title: string;
	title_color: string;
	bg_color: string;
	image_url?: string;
	image_position: ButtonImagePosition;
	type: ButtonType;
}
export interface Events {
	id: number;
	type: EventType;
	button_type: EventButtonType;
	show_thumbnail: boolean;
	show_highlights: boolean;
	title_type: EventTitleType;
	subtitle_type: EventSubTitleType;
	show_trade_count: boolean;
}
export interface Label {
	id: number;
	text: string;
	text_style: string;
	color: string;
	line_count: number;
}
export interface Cta {
	id: number;
	title: string;
	title_color: string;
	bg_color: string;
	image_url: string | null;
	image_position: ButtonImagePosition;
	type: ButtonType;
}
export interface Meta {
	pagination: Pagination;
}
export interface Pagination {
	page: number;
	pageSize: number;
	pageCount: number;
	total: number;
}
