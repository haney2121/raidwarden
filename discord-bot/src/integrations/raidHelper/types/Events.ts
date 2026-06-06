export interface RaidHelperEventData {
  date: string;
  signUps: SignUp[];
  color: string;
  classes: RaidClass[];
  roles: RaidRole[];
  description: string;
  channelType: string;
  title: string;
  templateId: string;
  serverId: string;
  leaderId: string;
  lastUpdated: number;
  displayTitle: string;
  closingTime: number;
  leaderName: string;
  advancedSettings: AdvancedSettings;
  startTime: number;
  channelName: string;
  id: string;
  time: string;
  endTime: number;
  announcements: any[];
  channelId: string;
}

export interface SignUp {
  entryTime: number;
  specName: string;
  name: string;
  roleName: string;
  roleEmoteId: string;
  className: string;
  specEmoteId: string;
  id: number;
  position: number;
  classEmoteId: string;
  userId: string;
  status: 'primary' | 'tentative' | 'bench' | 'absence' | string;
}

export interface RaidClass {
  specs: Spec[];
  name: string;
  limit: number;
  emoteId: string;
  type: 'primary' | 'default';
  effectiveName?: string;
}

export interface Spec {
  name: string;
  roleName: 'Tanks' | 'Healers' | 'Melee' | 'Ranged' | string;
  roleEmoteId: string;
  limit: number;
  emoteId: string;
}

export interface RaidRole {
  name: 'Tanks' | 'Melee' | 'Ranged' | 'Healers' | string;
  limit: number;
  emoteId: string;
}

export interface AdvancedSettings {
  temp_voicechannel: string;
  twelve_format: boolean;
  notes_enabled: boolean;
  limit_per_user: number;
  date1_emote: string;
  tentative_emote: string;
  apply_unregister: boolean;
  show_content: boolean;
  countdown2_emote: string;
  event_type: string;
  deletion: string;
  poll_order: string;
  limit: number;
  mention_mode: boolean;
  signups1_emote: string;
  text_2: string;
  bench_overflow: boolean;
  show_emotes: boolean;
  show_extra_specs: boolean;
  banned_roles: string;
  image: string;
  thumbnail: string;
  show_footer: boolean;
  apply_specreset: boolean;
  disable_reason: boolean;
  text_1: string;
  allow_duplicate: boolean;
  temp_time: number;
  forum_tags: string;
  show_classes: boolean;
  alt_names: boolean;
  time2_emote: string;
  preserve_order: string;
  tp_profile: string;
  force_reminders: string;
  tp_deletion: string;
  show_title: boolean;
  leader_emote: string;
  mentions: string;
  show_info: boolean;
  late_emote: string;
  create_discordevent: boolean;
  show_counter: boolean;
  show_banned: boolean;
  thread_logging: boolean;
  bench_emote: string;
  lower_limit: number;
  opt_out: string;
  color: string;
  use_nicknames: boolean;
  info_variant: string;
  show_on_overview: boolean;
  voice_channel: string;
  duration: number;
  pin_message: boolean;
  create_thread: string;
  spec_saving: boolean;
  vacuum: boolean;
  time1_emote: string;
  defaults_pre_req: boolean;
  poll_add_req: string;
  deadline: string;
  unregister_emote: string;
  horizontal_mode: boolean;
  poll_add: boolean;
  show_countdown: boolean;
  dkp_include: string;
  date2_emote: string;
  reminder: string;
  mention_leader: boolean;
  bold_all: boolean;
  custom: string;
  specs_per_signup: number;
  show_leader: boolean;
  font_style: string;
  signups2_emote: string;
  dkp_delay: string;
  temp_role: string;
  allowed_roles: string;
  queue_bench: boolean;
  show_roles: boolean;
  date_variant: string;
  response: string;
  dkp_amount: number;
  embed_profile: string;
  lock_at_limit: boolean;
  specreset_emote: string;
  ['12h_format']: boolean;
  disable_archiving: boolean;
  countdown1_emote: string;
  absence_emote: string;
  show_numbering: boolean;
  show_allowed: boolean;
  delete_thread: boolean;
  tr_include: string;
  attendance: string;
}
