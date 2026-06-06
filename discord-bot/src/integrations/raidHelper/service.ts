import { BASE_URL, raidHelperFetch } from "./client.ts";
import { RaidHelperEventData } from "./types/Events.ts";

export async function getRaidHelperEvent(
  id?: string,
): Promise<RaidHelperEventData | null> {
  if (!id) return null;

  const url = `${BASE_URL}/v4/events/${id}`;
  return raidHelperFetch<RaidHelperEventData>(url);
}

export async function getEventSignups(
  eventId?: string,
): Promise<string[] | null> {
  const event = await getRaidHelperEvent(eventId);
  if (!event) return null;

  return event.signUps.map((signup) => signup.name);
}
