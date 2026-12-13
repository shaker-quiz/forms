import POST_registrations_export_Admin from './forms/POST/registrations/export/Admin.json' with { type: 'json' }
import POST_registrations_export_Organizer from './forms/POST/registrations/export/Organizer.json' with { type: 'json' }
import POST_checkin_Admin from './forms/POST/checkin/Admin.json' with { type: 'json' }
import POST_checkin_Organizer from './forms/POST/checkin/Organizer.json' with { type: 'json' }
import POST_checkin_Unknown from './forms/POST/checkin/Unknown.json' with { type: 'json' }
import POST_user_Admin from './forms/POST/user/Admin.json' with { type: 'json' }
import POST_user_password_Admin from './forms/POST/user/password/Admin.json' with { type: 'json' }
import POST_user_role_Admin from './forms/POST/user/role/Admin.json' with { type: 'json' }
import POST_user_city_Admin from './forms/POST/user/city/Admin.json' with { type: 'json' }
import POST_theme_Admin from './forms/POST/theme/Admin.json' with { type: 'json' }
import POST_theme_cover_Admin from './forms/POST/theme/cover/Admin.json' with { type: 'json' }
import POST_theme_cover_Organizer from './forms/POST/theme/cover/Organizer.json' with { type: 'json' }
import POST_theme_Organizer from './forms/POST/theme/Organizer.json' with { type: 'json' }
import POST_registration_Admin from './forms/POST/registration/Admin.json' with { type: 'json' }
import POST_registration_Organizer from './forms/POST/registration/Organizer.json' with { type: 'json' }
import POST_game_Admin from './forms/POST/game/Admin.json' with { type: 'json' }
import POST_game_Organizer from './forms/POST/game/Organizer.json' with { type: 'json' }
import POST_city_vk_group_token_Admin from './forms/POST/city/vk_group_token/Admin.json' with { type: 'json' }
import POST_city_vk_group_token_Organizer from './forms/POST/city/vk_group_token/Organizer.json' with { type: 'json' }
import POST_city_Admin from './forms/POST/city/Admin.json' with { type: 'json' }
import POST_city_Organizer from './forms/POST/city/Organizer.json' with { type: 'json' }
import PATCH_user_Admin from './forms/PATCH/user/Admin.json' with { type: 'json' }
import PATCH_user_password_Admin from './forms/PATCH/user/password/Admin.json' with { type: 'json' }
import PATCH_user_role_Admin from './forms/PATCH/user/role/Admin.json' with { type: 'json' }
import PATCH_theme_Admin from './forms/PATCH/theme/Admin.json' with { type: 'json' }
import PATCH_theme_Organizer from './forms/PATCH/theme/Organizer.json' with { type: 'json' }
import PATCH_registration_Admin from './forms/PATCH/registration/Admin.json' with { type: 'json' }
import PATCH_registration_Organizer from './forms/PATCH/registration/Organizer.json' with { type: 'json' }
import PATCH_game_Admin from './forms/PATCH/game/Admin.json' with { type: 'json' }
import PATCH_game_theme_Admin from './forms/PATCH/game/theme/Admin.json' with { type: 'json' }
import PATCH_game_theme_Organizer from './forms/PATCH/game/theme/Organizer.json' with { type: 'json' }
import PATCH_game_Organizer from './forms/PATCH/game/Organizer.json' with { type: 'json' }
import PATCH_game_venue_Admin from './forms/PATCH/game/venue/Admin.json' with { type: 'json' }
import PATCH_game_venue_Organizer from './forms/PATCH/game/venue/Organizer.json' with { type: 'json' }
import PATCH_city_vk_group_token_Admin from './forms/PATCH/city/vk_group_token/Admin.json' with { type: 'json' }
import PATCH_city_vk_group_token_Organizer from './forms/PATCH/city/vk_group_token/Organizer.json' with { type: 'json' }
import PATCH_city_currency_Admin from './forms/PATCH/city/currency/Admin.json' with { type: 'json' }
import PATCH_city_currency_Organizer from './forms/PATCH/city/currency/Organizer.json' with { type: 'json' }
import PATCH_city_timezone_Admin from './forms/PATCH/city/timezone/Admin.json' with { type: 'json' }
import PATCH_city_timezone_Organizer from './forms/PATCH/city/timezone/Organizer.json' with { type: 'json' }
import PATCH_city_Admin from './forms/PATCH/city/Admin.json' with { type: 'json' }
import PATCH_city_country_Admin from './forms/PATCH/city/country/Admin.json' with { type: 'json' }
import PATCH_city_country_Organizer from './forms/PATCH/city/country/Organizer.json' with { type: 'json' }
import PATCH_city_Organizer from './forms/PATCH/city/Organizer.json' with { type: 'json' }
import PATCH_venue_Admin from './forms/PATCH/venue/Admin.json' with { type: 'json' }
import PATCH_venue_Organizer from './forms/PATCH/venue/Organizer.json' with { type: 'json' }
import PUT_theme_cover_Admin from './forms/PUT/theme/cover/Admin.json' with { type: 'json' }
import PUT_theme_cover_Organizer from './forms/PUT/theme/cover/Organizer.json' with { type: 'json' }

export const FormSchema = Object.freeze(
  /** @type {const} */ ({
    'POST/registrations/export/Admin': POST_registrations_export_Admin,
    'POST/registrations/export/Organizer': POST_registrations_export_Organizer,
    'POST/checkin/Admin': POST_checkin_Admin,
    'POST/checkin/Organizer': POST_checkin_Organizer,
    'POST/checkin/Unknown': POST_checkin_Unknown,
    'POST/user/Admin': POST_user_Admin,
    'POST/user/password/Admin': POST_user_password_Admin,
    'POST/user/role/Admin': POST_user_role_Admin,
    'POST/user/city/Admin': POST_user_city_Admin,
    'POST/theme/Admin': POST_theme_Admin,
    'POST/theme/cover/Admin': POST_theme_cover_Admin,
    'POST/theme/cover/Organizer': POST_theme_cover_Organizer,
    'POST/theme/Organizer': POST_theme_Organizer,
    'POST/registration/Admin': POST_registration_Admin,
    'POST/registration/Organizer': POST_registration_Organizer,
    'POST/game/Admin': POST_game_Admin,
    'POST/game/Organizer': POST_game_Organizer,
    'POST/city/vk_group_token/Admin': POST_city_vk_group_token_Admin,
    'POST/city/vk_group_token/Organizer': POST_city_vk_group_token_Organizer,
    'POST/city/Admin': POST_city_Admin,
    'POST/city/Organizer': POST_city_Organizer,
    'PATCH/user/Admin': PATCH_user_Admin,
    'PATCH/user/password/Admin': PATCH_user_password_Admin,
    'PATCH/user/role/Admin': PATCH_user_role_Admin,
    'PATCH/theme/Admin': PATCH_theme_Admin,
    'PATCH/theme/Organizer': PATCH_theme_Organizer,
    'PATCH/registration/Admin': PATCH_registration_Admin,
    'PATCH/registration/Organizer': PATCH_registration_Organizer,
    'PATCH/game/Admin': PATCH_game_Admin,
    'PATCH/game/theme/Admin': PATCH_game_theme_Admin,
    'PATCH/game/theme/Organizer': PATCH_game_theme_Organizer,
    'PATCH/game/Organizer': PATCH_game_Organizer,
    'PATCH/game/venue/Admin': PATCH_game_venue_Admin,
    'PATCH/game/venue/Organizer': PATCH_game_venue_Organizer,
    'PATCH/city/vk_group_token/Admin': PATCH_city_vk_group_token_Admin,
    'PATCH/city/vk_group_token/Organizer': PATCH_city_vk_group_token_Organizer,
    'PATCH/city/currency/Admin': PATCH_city_currency_Admin,
    'PATCH/city/currency/Organizer': PATCH_city_currency_Organizer,
    'PATCH/city/timezone/Admin': PATCH_city_timezone_Admin,
    'PATCH/city/timezone/Organizer': PATCH_city_timezone_Organizer,
    'PATCH/city/Admin': PATCH_city_Admin,
    'PATCH/city/country/Admin': PATCH_city_country_Admin,
    'PATCH/city/country/Organizer': PATCH_city_country_Organizer,
    'PATCH/city/Organizer': PATCH_city_Organizer,
    'PATCH/venue/Admin': PATCH_venue_Admin,
    'PATCH/venue/Organizer': PATCH_venue_Organizer,
    'PUT/theme/cover/Admin': PUT_theme_cover_Admin,
    'PUT/theme/cover/Organizer': PUT_theme_cover_Organizer
  }),
)

export const FormKind = Object.freeze(
  /** @type {const} */ ({
    'POST/registrations/export/Admin': 'Schema',
    'POST/registrations/export/Organizer': 'Schema',
    'POST/checkin/Admin': 'Schema',
    'POST/checkin/Organizer': 'Schema',
    'POST/checkin/Unknown': 'Schema',
    'POST/user/Admin': 'Schema',
    'POST/user/password/Admin': 'Schema',
    'POST/user/role/Admin': 'Schema',
    'POST/user/city/Admin': 'Schema',
    'POST/theme/Admin': 'Schema',
    'POST/theme/cover/Admin': 'Schema',
    'POST/theme/cover/Organizer': 'Schema',
    'POST/theme/Organizer': 'Schema',
    'POST/registration/Admin': 'Schema',
    'POST/registration/Organizer': 'Schema',
    'POST/game/Admin': 'Schema',
    'POST/game/Organizer': 'Schema',
    'POST/city/vk_group_token/Admin': 'Schema',
    'POST/city/vk_group_token/Organizer': 'Schema',
    'POST/city/Admin': 'Schema',
    'POST/city/Organizer': 'Schema',
    'PATCH/user/Admin': 'Schema',
    'PATCH/user/password/Admin': 'Schema',
    'PATCH/user/role/Admin': 'Schema',
    'PATCH/theme/Admin': 'Schema',
    'PATCH/theme/Organizer': 'Schema',
    'PATCH/registration/Admin': 'Schema',
    'PATCH/registration/Organizer': 'Schema',
    'PATCH/game/Admin': 'Schema',
    'PATCH/game/theme/Admin': 'Schema',
    'PATCH/game/theme/Organizer': 'Schema',
    'PATCH/game/Organizer': 'Schema',
    'PATCH/game/venue/Admin': 'Schema',
    'PATCH/game/venue/Organizer': 'Schema',
    'PATCH/city/vk_group_token/Admin': 'Schema',
    'PATCH/city/vk_group_token/Organizer': 'Schema',
    'PATCH/city/currency/Admin': 'Schema',
    'PATCH/city/currency/Organizer': 'Schema',
    'PATCH/city/timezone/Admin': 'Schema',
    'PATCH/city/timezone/Organizer': 'Schema',
    'PATCH/city/Admin': 'Schema',
    'PATCH/city/country/Admin': 'Schema',
    'PATCH/city/country/Organizer': 'Schema',
    'PATCH/city/Organizer': 'Schema',
    'PATCH/venue/Admin': 'Schema',
    'PATCH/venue/Organizer': 'Schema',
    'PUT/theme/cover/Admin': 'Schema',
    'PUT/theme/cover/Organizer': 'Schema'
  }),
)
