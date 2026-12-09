/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: ["class"],
    // Hover styles apply only on devices that can hover, so taps never stick in a hover state.
    future: { hoverOnlyWhenSupported: true },
    content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"],
  theme: {
  	extend: {
  		transitionTimingFunction: {
  			DEFAULT: 'cubic-bezier(0.23, 1, 0.32, 1)',
  			out: 'cubic-bezier(0.23, 1, 0.32, 1)',
  			'in-out': 'cubic-bezier(0.77, 0, 0.175, 1)'
  		},
  		borderRadius: {
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)'
  		},
  		colors: {
  			background: 'hsl(var(--background))',
  			foreground: 'hsl(var(--foreground))',
  			card: {
  				DEFAULT: 'hsl(var(--card))',
  				foreground: 'hsl(var(--card-foreground))'
  			},
  			popover: {
  				DEFAULT: 'hsl(var(--popover))',
  				foreground: 'hsl(var(--popover-foreground))'
  			},
  			primary: {
  				DEFAULT: 'hsl(var(--primary))',
  				foreground: 'hsl(var(--primary-foreground))'
  			},
  			secondary: {
  				DEFAULT: 'hsl(var(--secondary))',
  				foreground: 'hsl(var(--secondary-foreground))'
  			},
  			muted: {
  				DEFAULT: 'hsl(var(--muted))',
  				foreground: 'hsl(var(--muted-foreground))'
  			},
  			accent: {
  				DEFAULT: 'hsl(var(--accent))',
  				foreground: 'hsl(var(--accent-foreground))'
  			},
  			destructive: {
  				DEFAULT: 'hsl(var(--destructive))',
  				foreground: 'hsl(var(--destructive-foreground))'
  			},
  			border: 'hsl(var(--border))',
  			input: 'hsl(var(--input))',
  			ring: 'hsl(var(--ring))',
  			chart: {
  				'1': 'hsl(var(--chart-1))',
  				'2': 'hsl(var(--chart-2))',
  				'3': 'hsl(var(--chart-3))',
  				'4': 'hsl(var(--chart-4))',
  				'5': 'hsl(var(--chart-5))'
  			},
  			obsidian: '#020617',
  			ink: '#0F2F51',
  			muted2: '#43556B',
  			line: '#D6E4EE',
  			mist: '#E6EFF5',
  			cream: '#F5F9FB',
  			brand: {
  				DEFAULT: '#016F65',
  				dark: '#01584F',
  				soft: '#E0F1EE'
  			},
  			mango: '#2BA8E0',
  			night: { DEFAULT: '#0F2F51', 2: '#173E68', 3: '#1F4D80' },
  			paper: '#F2F7FA',
  			haze: '#B5CBDD',
  			tone: { DEFAULT: '#F2F7FA', 2: '#E6EFF5', 3: '#D6E4EE' },
  			slate2: '#43556B',
  			sunink: '#016F65',
  			sun: { DEFAULT: '#6EAE1E', 2: '#8DC63F' },
  			leaf: {
  				DEFAULT: '#3D7A12',
  				soft: '#EAF4DD'
  			},
  			coral: '#016F65',
  			teal: {
  				DEFAULT: '#2DD4BF',
  				light: '#5EEAD4',
  				dark: '#14B8A6'
  			},
  			ghost: '#F8FAFC',
  			steel: '#94A3B8',
  			sidebar: {
  				DEFAULT: 'hsl(var(--sidebar-background))',
  				foreground: 'hsl(var(--sidebar-foreground))',
  				primary: 'hsl(var(--sidebar-primary))',
  				'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
  				accent: 'hsl(var(--sidebar-accent))',
  				'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
  				border: 'hsl(var(--sidebar-border))',
  				ring: 'hsl(var(--sidebar-ring))'
  			}
  		},
  		fontFamily: {
  			heading: ['var(--font-heading)'],
  			// Class names kept so components need no edits: "spartan" is now the heading face, "figtree" the body face.
  			spartan: ['"Space Grotesk"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
  			figtree: ['"DM Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
  			serif: ['var(--font-serif)'],
  			body: ['var(--font-body)'],
  			display: ['var(--font-display)'],
  			mono: ['var(--font-mono)']
  		},
  		boxShadow: {
  			card: '0 6px 16px rgba(0,0,0,0.12)',
  			pill: '0 3px 12px rgba(0,0,0,0.10)',
  			soft: '0 1px 2px rgba(0,0,0,0.08), 0 4px 12px rgba(0,0,0,0.05)'
  		},
  		keyframes: {
  			'accordion-down': {
  				from: { height: '0' },
  				to: { height: 'var(--radix-accordion-content-height)' }
  			},
  			'accordion-up': {
  				from: { height: 'var(--radix-accordion-content-height)' },
  				to: { height: '0' }
  			}
  		},
  		animation: {
  			'accordion-down': 'accordion-down 0.2s ease-out',
  			'accordion-up': 'accordion-up 0.2s ease-out'
  		}
  	}
  },
  plugins: [require("tailwindcss-animate")],
}
