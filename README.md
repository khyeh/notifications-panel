# Notes

## Decisions

**Using redux over local state**
Since the app already uses redux as an established pattern as seen in the sidebar implementation, I opted to continue using redux. After all, it makes sense since the unread count is consumed in two places: the notifications-panel and its parent component header, making it shared state.


**Client-side fetch via API route**
I fetched client-side via `/api/notifications` in a `useNotifications` hook. This mirrors the `useActivity` pattern already in the codebase. However, I think it would make more sense to make this API call server-side so users wouldn't have to see the loading state every time they refresh the page. 

## What I would do with more time

### Establish a new pattern for fetching data via SSR. 

Any API calls that are made on initial render can follow this pattern. We should modify use-activity.ts to follow this pattern as well unless the data is only fetched via user interactions. This pattern would look something like this:

src/app/(main)/layout.tsx
- since this is a server component so we'll make the API call here. Make the function async and call getNotifications() here. Pass the results of the API call into the header component as props

src/components/header/index.tsx
- receive the props from layout and pass it into the NotificationsPanel component.

src/components/notifications-panel/index.tsx
- receive the props from header.
- create a useEffect. Inside,
  - if the props from header is truthy, call our setNotifications from redux to update redux state. 
  - else fall back to our existing pattern and make a client side fetch

### Click outside to close the dropdown

The panel currently only closes by clicking the bell again. Adding a useRef and mousedown listener on document would allow the panel to be closed on an outside click.

### Display timestamps on notifications

Each notification comes with a timestamp. We can inform users when the notification was created ("30 minutes ago")

### Pagination or Infinite Scroll 

Actual notifications in a production codebase will output more than what can be shown on the screen without scrolling. We can implement pagination (load more) or infinite scroll for better UX.

### Save the read clicks to local storage

When users refresh the page they will see their notifications as unread again. Ideally we would make an API call each time they click on the button, but a short-term FE workaround would be to update local storage so that their actions can persist across page refreshes or browser sessions.

### Add Accessibility

Aria labels, keyboard navigation (closing panels via the "esc" key), screen reader support needs to be added.

### Unit tests

Add testing library to add unit test coverage for the components. Also add unit tests to ensure that the reducers are modifying state correctly.

## Known issues

I noticed `getActivity` has a random error simulation with no error handling in the consuming component. I didn't fix this as it was outside the scope of this exercise, but I added error handling for useNotifications in response to this.