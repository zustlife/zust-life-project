export interface Web3FormsResult {
  ok: boolean
  error?: string
}

export async function submitToWeb3Forms(
  subject: string,
  fields: Record<string, string | number>,
  timeoutMs = 8000,
): Promise<Web3FormsResult> {
  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim()
  if (!accessKey) {
    return {
      ok: false,
      error:
        'Web3Forms access key is not configured yet. Add VITE_WEB3FORMS_ACCESS_KEY in .env.local or email pavan@zust-life.com directly.',
    }
  }

  const controller = new AbortController()
  const timeoutId = window.setTimeout(() => controller.abort(), timeoutMs)

  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: accessKey,
        subject,
        from_name: 'Zustlife Website',
        ...fields,
      }),
    })

    const result = (await response.json()) as { success?: boolean; message?: string }
    if (!response.ok || !result.success) {
      return {
        ok: false,
        error:
          result.message ||
          'Unable to send right now. Please try again or email pavan@zust-life.com directly.',
      }
    }

    return { ok: true }
  } catch {
    return {
      ok: false,
      error: 'Unable to send right now. Please try again or email pavan@zust-life.com directly.',
    }
  } finally {
    window.clearTimeout(timeoutId)
  }
}
